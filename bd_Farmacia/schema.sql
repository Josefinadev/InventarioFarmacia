-- Base de datos: bd_Farmacia

CREATE DATABASE IF NOT EXISTS bd_Farmacia;
USE bd_Farmacia;

-- Tabla Laboratorio
CREATE TABLE Laboratorio (
    CodLab INT PRIMARY KEY AUTO_INCREMENT,
    razonSocial VARCHAR(100) NOT NULL,
    direccion VARCHAR(200),
    telefono VARCHAR(20),
    email VARCHAR(100),
    contacto VARCHAR(100)
);

-- Tabla Especialidad
CREATE TABLE Especialidad (
    CodEspec INT PRIMARY KEY AUTO_INCREMENT,
    descripcionEsp VARCHAR(100) NOT NULL
);

-- Tabla TipoMedic
CREATE TABLE TipoMedic (
    CodTipoMed INT PRIMARY KEY AUTO_INCREMENT,
    descripcion VARCHAR(100) NOT NULL
);

-- Tabla Medicamento
CREATE TABLE Medicamento (
    CodMedicamento INT PRIMARY KEY AUTO_INCREMENT,
    descripcionMed VARCHAR(200) NOT NULL,
    fechaFabricacion DATE,
    fechaVencimiento DATE,
    Presentacion VARCHAR(100),
    stock INT DEFAULT 0,
    precioVentaUni DECIMAL(10,2),
    precioVentaPres DECIMAL(10,2),
    CodTipoMed INT,
    Marca VARCHAR(100),
    CodEspec INT,
    FOREIGN KEY (CodTipoMed) REFERENCES TipoMedic(CodTipoMed),
    FOREIGN KEY (CodEspec) REFERENCES Especialidad(CodEspec)
);

-- Tabla OrdenVenta
CREATE TABLE OrdenVenta (
    NroOrdenVta INT PRIMARY KEY AUTO_INCREMENT,
    fechaEmision DATE NOT NULL,
    Motivo VARCHAR(200),
    Situacion VARCHAR(50) DEFAULT 'Pendiente'
);

-- Tabla DetalleOrdenVta
CREATE TABLE DetalleOrdenVta (
    NroOrdenVta INT,
    CodMedicamento INT,
    descripcionMed VARCHAR(200),
    cantidadRequerida INT NOT NULL,
    PRIMARY KEY (NroOrdenVta, CodMedicamento),
    FOREIGN KEY (NroOrdenVta) REFERENCES OrdenVenta(NroOrdenVta),
    FOREIGN KEY (CodMedicamento) REFERENCES Medicamento(CodMedicamento)
);

-- Tabla OrdenCompra
CREATE TABLE OrdenCompra (
    NroOrdenC INT PRIMARY KEY AUTO_INCREMENT,
    fechaEmision DATE NOT NULL,
    Situacion VARCHAR(50) DEFAULT 'Pendiente',
    Total DECIMAL(10,2) DEFAULT 0,
    CodLab INT,
    NroFacturaProv VARCHAR(50),
    FOREIGN KEY (CodLab) REFERENCES Laboratorio(CodLab)
);

-- Tabla DetalleOrdenCompra
CREATE TABLE DetalleOrdenCompra (
    NroOrdenC INT,
    CodMedicamento INT,
    descripcion VARCHAR(200),
    cantidad INT NOT NULL,
    precio DECIMAL(10,2),
    montouni DECIMAL(10,2),
    PRIMARY KEY (NroOrdenC, CodMedicamento),
    FOREIGN KEY (NroOrdenC) REFERENCES OrdenCompra(NroOrdenC),
    FOREIGN KEY (CodMedicamento) REFERENCES Medicamento(CodMedicamento)
);

-- Insertar datos de ejemplo
INSERT INTO Laboratorio (razonSocial, direccion, telefono, email, contacto) VALUES
('Pfizer', 'Av. Principal 123', '987654321', 'contacto@pfizer.com', 'Juan Pérez'),
('Bayer', 'Calle Secundaria 456', '912345678', 'contacto@bayer.com', 'María López');

INSERT INTO Especialidad (descripcionEsp) VALUES
('Analgésicos'),
('Antibióticos'),
('Antihistamínicos');

INSERT INTO TipoMedic (descripcion) VALUES
('Tableta'),
('Cápsula'),
('Jarabe');

INSERT INTO Medicamento (descripcionMed, fechaFabricacion, fechaVencimiento, Presentacion, stock, precioVentaUni, precioVentaPres, CodTipoMed, Marca, CodEspec) VALUES
('Paracetamol 500mg', '2024-01-15', '2025-01-15', 'Caja x 30 tabletas', 100, 0.50, 15.00, 1, 'Genérico', 1),
('Amoxicilina 500mg', '2024-02-01', '2025-02-01', 'Caja x 20 cápsulas', 50, 1.00, 20.00, 2, 'Bayer', 2);

INSERT INTO OrdenVenta (fechaEmision, Motivo, Situacion) VALUES
('2024-12-01', 'Venta a cliente regular', 'Completada'),
('2024-12-02', 'Venta a cliente nuevo', 'Pendiente');

INSERT INTO DetalleOrdenVta (NroOrdenVta, CodMedicamento, descripcionMed, cantidadRequerida) VALUES
(1, 1, 'Paracetamol 500mg', 10),
(1, 2, 'Amoxicilina 500mg', 5);

INSERT INTO OrdenCompra (fechaEmision, Situacion, Total, CodLab, NroFacturaProv) VALUES
('2024-11-20', 'Recibida', 500.00, 1, 'FAC-001'),
('2024-11-25', 'Pendiente', 750.00, 2, 'FAC-002');

INSERT INTO DetalleOrdenCompra (NroOrdenC, CodMedicamento, descripcion, cantidad, precio, montouni) VALUES
(1, 1, 'Paracetamol 500mg', 100, 0.35, 35.00),
(1, 2, 'Amoxicilina 500mg', 50, 0.80, 40.00);