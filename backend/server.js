const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3007;

app.use(cors());
app.use(express.json());

// Configuración de conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  port: 3307,
  password: 'admin123',
  database: 'bd_Farmacia'
});

db.connect(err => {
  if (err) {
    console.error('Error conectando a MySQL:', err);
    return;
  }
  console.log('Conectado a MySQL');
});

// ========== MEDICAMENTOS ==========
app.get('/api/medicamentos', (req, res) => {
  db.query('SELECT * FROM Medicamento', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post('/api/medicamentos', (req, res) => {
  const { descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec } = req.body;
  
  if (stock < 0) {
    return res.status(400).json({ error: 'El stock no puede ser negativo' });
  }
  
  db.query(
    'INSERT INTO Medicamento (descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId, ...req.body });
    }
  );
});

app.put('/api/medicamentos/:id', (req, res) => {
  const { id } = req.params;
  const { descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec } = req.body;
  
  if (stock < 0) {
    return res.status(400).json({ error: 'El stock no puede ser negativo' });
  }
  
  db.query(
    'UPDATE Medicamento SET descripcionMed=?, fechaFabricacion=?, fechaVencimiento=?, Presentacion=?, stock=?, precioVentaUni=?, precioVentaPres=?, CodTipoMed=?, Marca=?, CodEspec=? WHERE CodMedicamento=?',
    [descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec, id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

app.delete('/api/medicamentos/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM Medicamento WHERE CodMedicamento = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

// ========== ORDENES DE VENTA ==========
app.get('/api/ordenes-venta', (req, res) => {
  db.query('SELECT * FROM OrdenVenta ORDER BY NroOrdenVta DESC', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

app.post('/api/ordenes-venta', (req, res) => {
  const { fechaEmision, Motivo, Situacion, detalles } = req.body;
  
  // Validar stock antes de crear la orden
  const validaciones = detalles.map(detalle => {
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT stock, descripcionMed FROM Medicamento WHERE CodMedicamento = ?',
        [detalle.CodMedicamento],
        (err, results) => {
          if (err) reject(err);
          if (results.length === 0) {
            reject(new Error(`Medicamento con código ${detalle.CodMedicamento} no existe`));
          }
          if (results[0].stock < detalle.cantidadRequerida) {
            reject(new Error(`Stock insuficiente para ${results[0].descripcionMed}. Disponible: ${results[0].stock}, Solicitado: ${detalle.cantidadRequerida}`));
          }
          resolve();
        }
      );
    });
  });

  Promise.all(validaciones)
    .then(() => {
      // Insertar orden de venta
      db.query(
        'INSERT INTO OrdenVenta (fechaEmision, Motivo, Situacion) VALUES (?, ?, ?)',
        [fechaEmision, Motivo, Situacion || 'Pendiente'],
        (err, result) => {
          if (err) return res.status(500).json(err);
          
          const ordenId = result.insertId;
          
          // Insertar detalles y actualizar stock
          const insertPromises = detalles.map(detalle => {
            return new Promise((resolve, reject) => {
              db.query(
                'INSERT INTO DetalleOrdenVta (NroOrdenVta, CodMedicamento, descripcionMed, cantidadRequerida) VALUES (?, ?, ?, ?)',
                [ordenId, detalle.CodMedicamento, detalle.descripcionMed, detalle.cantidadRequerida],
                (err) => {
                  if (err) reject(err);
                  
                  // Actualizar stock
                  db.query(
                    'UPDATE Medicamento SET stock = stock - ? WHERE CodMedicamento = ?',
                    [detalle.cantidadRequerida, detalle.CodMedicamento],
                    (err) => {
                      if (err) reject(err);
                      resolve();
                    }
                  );
                }
              );
            });
          });
          
          Promise.all(insertPromises)
            .then(() => res.json({ id: ordenId, success: true }))
            .catch(err => res.status(500).json({ error: err.message }));
        }
      );
    })
    .catch(err => res.status(400).json({ error: err.message }));
});

// ========== DETALLE ORDEN VENTA ==========
app.get('/api/detalle-venta/:ordenId', (req, res) => {
  const ordenId = req.params.ordenId;
  db.query(
    'SELECT * FROM DetalleOrdenVta WHERE NroOrdenVta = ?',
    [ordenId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

// ========== ORDENES DE COMPRA ==========
app.get('/api/ordenes-compra', (req, res) => {
  db.query(
    'SELECT oc.*, l.razonSocial FROM OrdenCompra oc LEFT JOIN Laboratorio l ON oc.CodLab = l.CodLab ORDER BY oc.NroOrdenC DESC',
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.post('/api/ordenes-compra', (req, res) => {
  const { fechaEmision, Situacion, CodLab, NroFacturaProv, detalles } = req.body;
  
  // Calcular total
  const total = detalles.reduce((sum, det) => sum + (det.cantidad * det.precio), 0);
  
  db.query(
    'INSERT INTO OrdenCompra (fechaEmision, Situacion, Total, CodLab, NroFacturaProv) VALUES (?, ?, ?, ?, ?)',
    [fechaEmision, Situacion || 'Pendiente', total, CodLab, NroFacturaProv],
    (err, result) => {
      if (err) return res.status(500).json(err);
      
      const ordenId = result.insertId;
      
      // Insertar detalles y actualizar stock
      const insertPromises = detalles.map(detalle => {
        return new Promise((resolve, reject) => {
          const montouni = detalle.cantidad * detalle.precio;
          db.query(
            'INSERT INTO DetalleOrdenCompra (NroOrdenC, CodMedicamento, descripcion, cantidad, precio, montouni) VALUES (?, ?, ?, ?, ?, ?)',
            [ordenId, detalle.CodMedicamento, detalle.descripcion, detalle.cantidad, detalle.precio, montouni],
            (err) => {
              if (err) reject(err);
              
              // Aumentar stock
              db.query(
                'UPDATE Medicamento SET stock = stock + ? WHERE CodMedicamento = ?',
                [detalle.cantidad, detalle.CodMedicamento],
                (err) => {
                  if (err) reject(err);
                  resolve();
                }
              );
            }
          );
        });
      });
      
      Promise.all(insertPromises)
        .then(() => res.json({ id: ordenId, success: true }))
        .catch(err => res.status(500).json({ error: err.message }));
    }
  );
});

// ========== DETALLE ORDEN COMPRA ==========
app.get('/api/detalle-compra/:ordenId', (req, res) => {
  const ordenId = req.params.ordenId;
  db.query(
    'SELECT * FROM DetalleOrdenCompra WHERE NroOrdenC = ?',
    [ordenId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

// ========== LABORATORIOS ==========
app.get('/api/laboratorios', (req, res) => {
  db.query('SELECT * FROM Laboratorio', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ========== TIPOS DE MEDICAMENTO ==========
app.get('/api/tipos-medicamento', (req, res) => {
  db.query('SELECT * FROM TipoMedic', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ========== ESPECIALIDADES ==========
app.get('/api/especialidades', (req, res) => {
  db.query('SELECT * FROM Especialidad', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ========== REPORTES ==========
app.get('/api/reportes/stock-bajo', (req, res) => {
  db.query(
    'SELECT * FROM Medicamento WHERE stock < 20 ORDER BY stock ASC',
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.get('/api/reportes/por-vencer', (req, res) => {
  db.query(
    'SELECT * FROM Medicamento WHERE fechaVencimiento <= DATE_ADD(CURDATE(), INTERVAL 30 DAY) ORDER BY fechaVencimiento ASC',
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.get('/api/reportes/ventas-hoy', (req, res) => {
  db.query(
    'SELECT * FROM OrdenVenta WHERE DATE(fechaEmision) = CURDATE()',
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.listen(port, () => {
  console.log(`Servidor backend ejecutándose en http://localhost:${port}`);
});