'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:3007/api'

export default function Home() {
  // ========== DATOS GENERALES ==========
  const [medicamentos, setMedicamentos] = useState([])
  const [ordenesVenta, setOrdenesVenta] = useState([])
  const [ordenesCompra, setOrdenesCompra] = useState([])
  const [laboratorios, setLaboratorios] = useState([])
  const [tiposMedicamento, setTiposMedicamento] = useState([])
  const [especialidades, setEspecialidades] = useState([])
  
  // ========== REPORTES ==========
  const [reporteStockBajo, setReporteStockBajo] = useState([])
  const [reportePorVencer, setReportePorVencer] = useState([])
  const [reporteVentasHoy, setReporteVentasHoy] = useState([])

  // ========== FORMULARIOS Y ESTADOS DE UI ==========
  const [tabActiva, setTabActiva] = useState('medicamentos')
  const [editandoMedicamento, setEditandoMedicamento] = useState(null)
  const [detalleOrdenVentaId, setDetalleOrdenVentaId] = useState(null)
  const [detalleOrdenVentaData, setDetalleOrdenVentaData] = useState([])
  const [detalleOrdenCompraId, setDetalleOrdenCompraId] = useState(null)
  const [detalleOrdenCompraData, setDetalleOrdenCompraData] = useState([])

  // ========== MEDICAMENTO ==========
  const [newMedicamento, setNewMedicamento] = useState({
    descripcionMed: '',
    fechaFabricacion: '',
    fechaVencimiento: '',
    Presentacion: '',
    stock: 0,
    precioVentaUni: 0,
    precioVentaPres: 0,
    CodTipoMed: '',
    Marca: '',
    CodEspec: ''
  })

  // ========== ORDEN VENTA CON CARRITO ==========
  const [carritoVenta, setCarritoVenta] = useState([])
  const [newOrdenVenta, setNewOrdenVenta] = useState({
    fechaEmision: new Date().toISOString().split('T')[0],
    Motivo: '',
    medicamentoSeleccionado: '',
    cantidadVenta: 1
  })

  // ========== ORDEN COMPRA CON CARRITO ==========
  const [carritoCompra, setCarritoCompra] = useState([])
  const [newOrdenCompra, setNewOrdenCompra] = useState({
    fechaEmision: new Date().toISOString().split('T')[0],
    CodLab: '',
    NroFacturaProv: '',
    medicamentoSeleccionado: '',
    cantidadCompra: 1,
    precioCompra: 0
  })

  useEffect(() => {
    fetchMedicamentos()
    fetchOrdenesVenta()
    fetchOrdenesCompra()
    fetchLaboratorios()
    fetchTiposMedicamento()
    fetchEspecialidades()
    fetchReportes()
  }, [])

  // ========== FETCH FUNCIONES ==========
  const fetchMedicamentos = async () => {
    try {
      const response = await axios.get(`${API_URL}/medicamentos`)
      setMedicamentos(response.data)
    } catch (error) {
      console.error('Error fetching medicamentos:', error)
    }
  }

  const fetchOrdenesVenta = async () => {
    try {
      const response = await axios.get(`${API_URL}/ordenes-venta`)
      setOrdenesVenta(response.data)
    } catch (error) {
      console.error('Error fetching ordenes venta:', error)
    }
  }

  const fetchOrdenesCompra = async () => {
    try {
      const response = await axios.get(`${API_URL}/ordenes-compra`)
      setOrdenesCompra(response.data)
    } catch (error) {
      console.error('Error fetching ordenes compra:', error)
    }
  }

  const fetchLaboratorios = async () => {
    try {
      const response = await axios.get(`${API_URL}/laboratorios`)
      setLaboratorios(response.data)
    } catch (error) {
      console.error('Error fetching laboratorios:', error)
    }
  }

  const fetchTiposMedicamento = async () => {
    try {
      const response = await axios.get(`${API_URL}/tipos-medicamento`)
      setTiposMedicamento(response.data)
    } catch (error) {
      console.error('Error fetching tipos medicamento:', error)
    }
  }

  const fetchEspecialidades = async () => {
    try {
      const response = await axios.get(`${API_URL}/especialidades`)
      setEspecialidades(response.data)
    } catch (error) {
      console.error('Error fetching especialidades:', error)
    }
  }

  const fetchReportes = async () => {
    try {
      const [stockBajo, porVencer, ventasHoy] = await Promise.all([
        axios.get(`${API_URL}/reportes/stock-bajo`),
        axios.get(`${API_URL}/reportes/por-vencer`),
        axios.get(`${API_URL}/reportes/ventas-hoy`)
      ])
      setReporteStockBajo(stockBajo.data)
      setReportePorVencer(porVencer.data)
      setReporteVentasHoy(ventasHoy.data)
    } catch (error) {
      console.error('Error fetching reportes:', error)
    }
  }

  const fetchDetalleOrdenVenta = async (ordenId) => {
    try {
      const response = await axios.get(`${API_URL}/detalle-venta/${ordenId}`)
      setDetalleOrdenVentaData(response.data)
      setDetalleOrdenVentaId(ordenId)
    } catch (error) {
      console.error('Error fetching detalle orden venta:', error)
    }
  }

  const fetchDetalleOrdenCompra = async (ordenId) => {
    try {
      const response = await axios.get(`${API_URL}/detalle-compra/${ordenId}`)
      setDetalleOrdenCompraData(response.data)
      setDetalleOrdenCompraId(ordenId)
    } catch (error) {
      console.error('Error fetching detalle orden compra:', error)
    }
  }

  // ========== MANEJADORES MEDICAMENTOS ==========
  const handleAddMedicamento = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/medicamentos`, newMedicamento)
      fetchMedicamentos()
      setNewMedicamento({
        descripcionMed: '',
        fechaFabricacion: '',
        fechaVencimiento: '',
        Presentacion: '',
        stock: 0,
        precioVentaUni: 0,
        precioVentaPres: 0,
        CodTipoMed: '',
        Marca: '',
        CodEspec: ''
      })
      alert('✅ Medicamento agregado correctamente')
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.error || error.message))
    }
  }

  const handleEditMedicamento = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`${API_URL}/medicamentos/${editandoMedicamento.CodMedicamento}`, editandoMedicamento)
      fetchMedicamentos()
      setEditandoMedicamento(null)
      alert('✅ Medicamento actualizado')
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.error || error.message))
    }
  }

  const handleDeleteMedicamento = async (id) => {
    if (confirm('¿Estás seguro?')) {
      try {
        await axios.delete(`${API_URL}/medicamentos/${id}`)
        fetchMedicamentos()
        alert('✅ Medicamento eliminado')
      } catch (error) {
        alert('❌ Error: ' + error.message)
      }
    }
  }

  // ========== MANEJADORES CARRITO VENTA ==========
  const handleAgregarACarritoVenta = (e) => {
    e.preventDefault()
    if (!newOrdenVenta.medicamentoSeleccionado) { alert('Selecciona medicamento'); return }
    const med = medicamentos.find(m => m.CodMedicamento == newOrdenVenta.medicamentoSeleccionado)
    if (!med) { alert('Medicamento no encontrado'); return }
    if (newOrdenVenta.cantidadVenta <= 0) { alert('Cantidad debe ser > 0'); return }
    if (med.stock < newOrdenVenta.cantidadVenta) { alert(`Stock insuficiente. Disponible: ${med.stock}`); return }

    const existe = carritoVenta.find(item => item.CodMedicamento == newOrdenVenta.medicamentoSeleccionado)
    if (existe) {
      if (existe.cantidadRequerida + newOrdenVenta.cantidadVenta > med.stock) { alert(`Stock insuficiente`); return }
      existe.cantidadRequerida += newOrdenVenta.cantidadVenta
      setCarritoVenta([...carritoVenta])
    } else {
      setCarritoVenta([...carritoVenta, {
        CodMedicamento: med.CodMedicamento,
        descripcionMed: med.descripcionMed,
        cantidadRequerida: newOrdenVenta.cantidadVenta,
        precioUnitario: med.precioVentaUni
      }])
    }
    setNewOrdenVenta({...newOrdenVenta, medicamentoSeleccionado: '', cantidadVenta: 1})
  }

  const handleEliminarDelCarritoVenta = (codMedicamento) => {
    setCarritoVenta(carritoVenta.filter(item => item.CodMedicamento != codMedicamento))
  }

  const handleGuardarOrdenVenta = async (e) => {
    e.preventDefault()
    if (carritoVenta.length === 0) { alert('Agrega medicamentos'); return }
    if (!newOrdenVenta.fechaEmision) { alert('Selecciona fecha'); return }

    try {
      await axios.post(`${API_URL}/ordenes-venta`, {
        fechaEmision: newOrdenVenta.fechaEmision,
        Motivo: newOrdenVenta.Motivo || 'Venta sin especificar',
        Situacion: 'Completada',
        detalles: carritoVenta
      })
      fetchOrdenesVenta()
      fetchMedicamentos()
      setCarritoVenta([])
      setNewOrdenVenta({ fechaEmision: new Date().toISOString().split('T')[0], Motivo: '', medicamentoSeleccionado: '', cantidadVenta: 1 })
      alert('✅ Orden guardada')
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.error || error.message))
    }
  }

  // ========== MANEJADORES CARRITO COMPRA ==========
  const handleAgregarACarritoCompra = (e) => {
    e.preventDefault()
    if (!newOrdenCompra.medicamentoSeleccionado) { alert('Selecciona medicamento'); return }
    if (!newOrdenCompra.CodLab) { alert('Selecciona laboratorio'); return }
    if (newOrdenCompra.cantidadCompra <= 0) { alert('Cantidad > 0'); return }
    if (newOrdenCompra.precioCompra <= 0) { alert('Precio > 0'); return }

    const med = medicamentos.find(m => m.CodMedicamento == newOrdenCompra.medicamentoSeleccionado)
    if (!med) { alert('Medicamento no encontrado'); return }

    const existe = carritoCompra.find(item => item.CodMedicamento == newOrdenCompra.medicamentoSeleccionado)
    if (existe) {
      existe.cantidad += newOrdenCompra.cantidadCompra
      setCarritoCompra([...carritoCompra])
    } else {
      setCarritoCompra([...carritoCompra, {
        CodMedicamento: med.CodMedicamento,
        descripcion: med.descripcionMed,
        cantidad: newOrdenCompra.cantidadCompra,
        precio: newOrdenCompra.precioCompra
      }])
    }
    setNewOrdenCompra({...newOrdenCompra, medicamentoSeleccionado: '', cantidadCompra: 1, precioCompra: 0})
  }

  const handleEliminarDelCarritoCompra = (codMedicamento) => {
    setCarritoCompra(carritoCompra.filter(item => item.CodMedicamento != codMedicamento))
  }

  const handleGuardarOrdenCompra = async (e) => {
    e.preventDefault()
    if (carritoCompra.length === 0) { alert('Agrega medicamentos'); return }
    if (!newOrdenCompra.CodLab) { alert('Selecciona laboratorio'); return }
    if (!newOrdenCompra.fechaEmision) { alert('Selecciona fecha'); return }

    try {
      await axios.post(`${API_URL}/ordenes-compra`, {
        fechaEmision: newOrdenCompra.fechaEmision,
        Situacion: 'Completada',
        CodLab: newOrdenCompra.CodLab,
        NroFacturaProv: newOrdenCompra.NroFacturaProv || 'SIN FACTURA',
        detalles: carritoCompra
      })
      fetchOrdenesCompra()
      fetchMedicamentos()
      setCarritoCompra([])
      setNewOrdenCompra({ fechaEmision: new Date().toISOString().split('T')[0], CodLab: '', NroFacturaProv: '', medicamentoSeleccionado: '', cantidadCompra: 1, precioCompra: 0 })
      alert('✅ Orden guardada')
    } catch (error) {
      alert('❌ Error: ' + (error.response?.data?.error || error.message))
    }
  }

  // ========== HELPERS ==========
  const calcularTotalCarritoVenta = () => carritoVenta.reduce((t, i) => t + (i.cantidadRequerida * i.precioUnitario), 0).toFixed(2)
  const calcularTotalCarritoCompra = () => carritoCompra.reduce((t, i) => t + (i.cantidad * i.precio), 0).toFixed(2)

  // ========== ESTILOS ==========
  const estilosTab = {
    button: (activo) => ({ padding: '12px 20px', border: 'none', borderRadius: '6px 6px 0 0', cursor: 'pointer', backgroundColor: activo ? '#0070f3' : '#ddd', color: activo ? 'white' : '#333', marginRight: '5px', fontSize: '14px', fontWeight: activo ? 'bold' : 'normal' }),
    contenedor: { padding: '20px', backgroundColor: 'white', borderRadius: '0 6px 6px 6px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginTop: '-4px' }
  }

  const estilosCard = {
    base: { padding: '15px', backgroundColor: 'white', marginBottom: '10px', borderRadius: '6px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f0f0f0' },
    encabezado: { fontWeight: 'bold', fontSize: '16px', marginBottom: '8px', color: '#333' },
    detalles: { fontSize: '0.9em', color: '#666', marginTop: '5px' },
    botones: {
      container: { marginTop: '10px', display: 'flex', gap: '8px' },
      editar: { padding: '6px 12px', backgroundColor: '#ffc107', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
      eliminar: { padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
      ver: { padding: '6px 12px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
    }
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '30px', color: '#333', textAlign: 'center' }}>💊 Sistema de Gestión de Farmacia</h1>

      <div style={{ marginBottom: '20px', display: 'flex', flexWrap: 'wrap' }}>
        <button style={estilosTab.button(tabActiva === 'medicamentos')} onClick={() => setTabActiva('medicamentos')}>📋 Medicamentos</button>
        <button style={estilosTab.button(tabActiva === 'ventas')} onClick={() => setTabActiva('ventas')}>🛒 Ventas</button>
        <button style={estilosTab.button(tabActiva === 'compras')} onClick={() => setTabActiva('compras')}>📦 Compras</button>
        <button style={estilosTab.button(tabActiva === 'reportes')} onClick={() => setTabActiva('reportes')}>📊 Reportes</button>
      </div>

      <div style={estilosTab.contenedor}>
        {/* TAB: MEDICAMENTOS */}
        {tabActiva === 'medicamentos' && (
          <div>
            <h2 style={{ marginBottom: '20px', color: '#555' }}>📋 Medicamentos</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <form onSubmit={editandoMedicamento ? handleEditMedicamento : handleAddMedicamento} style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '1px solid #ddd' }}>
                  <h3>{editandoMedicamento ? '✏️ Editar' : '➕ Agregar'}</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
                    <input type="text" placeholder="Descripción" value={editandoMedicamento ? editandoMedicamento.descripcionMed : newMedicamento.descripcionMed} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, descripcionMed: e.target.value}) : setNewMedicamento({...newMedicamento, descripcionMed: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} required />
                    <input type="date" value={editandoMedicamento ? editandoMedicamento.fechaFabricacion : newMedicamento.fechaFabricacion} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, fechaFabricacion: e.target.value}) : setNewMedicamento({...newMedicamento, fechaFabricacion: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <input type="date" value={editandoMedicamento ? editandoMedicamento.fechaVencimiento : newMedicamento.fechaVencimiento} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, fechaVencimiento: e.target.value}) : setNewMedicamento({...newMedicamento, fechaVencimiento: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <input type="text" placeholder="Presentación" value={editandoMedicamento ? editandoMedicamento.Presentacion : newMedicamento.Presentacion} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, Presentacion: e.target.value}) : setNewMedicamento({...newMedicamento, Presentacion: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <input type="number" placeholder="Stock" value={editandoMedicamento ? editandoMedicamento.stock : newMedicamento.stock} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, stock: parseInt(e.target.value)}) : setNewMedicamento({...newMedicamento, stock: parseInt(e.target.value)})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <input type="number" step="0.01" placeholder="Precio" value={editandoMedicamento ? editandoMedicamento.precioVentaUni : newMedicamento.precioVentaUni} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, precioVentaUni: parseFloat(e.target.value)}) : setNewMedicamento({...newMedicamento, precioVentaUni: parseFloat(e.target.value)})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <select value={editandoMedicamento ? editandoMedicamento.CodTipoMed : newMedicamento.CodTipoMed} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, CodTipoMed: e.target.value}) : setNewMedicamento({...newMedicamento, CodTipoMed: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
                      <option value="">Tipo</option>
                      {tiposMedicamento.map(t => <option key={t.CodTipoMed} value={t.CodTipoMed}>{t.descripcion}</option>)}
                    </select>
                    <input type="text" placeholder="Marca" value={editandoMedicamento ? editandoMedicamento.Marca : newMedicamento.Marca} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, Marca: e.target.value}) : setNewMedicamento({...newMedicamento, Marca: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
                    <select value={editandoMedicamento ? editandoMedicamento.CodEspec : newMedicamento.CodEspec} onChange={(e) => editandoMedicamento ? setEditandoMedicamento({...editandoMedicamento, CodEspec: e.target.value}) : setNewMedicamento({...newMedicamento, CodEspec: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
                      <option value="">Especialidad</option>
                      {especialidades.map(e => <option key={e.CodEspec} value={e.CodEspec}>{e.descripcionEsp}</option>)}
                    </select>
                  </div>
                  <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>{editandoMedicamento ? '💾 Actualizar' : '➕ Agregar'}</button>
                  {editandoMedicamento && <button type="button" onClick={() => setEditandoMedicamento(null)} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>❌ Cancelar</button>}
                </form>
              </div>
              <div>
                <h3>Medicamentos ({medicamentos.length})</h3>
                <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                  {medicamentos.map(med => (
                    <div key={med.CodMedicamento} style={estilosCard.base}>
                      <div style={estilosCard.encabezado}>{med.descripcionMed}</div>
                      <div style={estilosCard.detalles}>
                        <div>📦 Stock: {med.stock}</div>
                        <div>💰 Precio: S/{med.precioVentaUni}</div>
                        <div>📅 Vence: {med.fechaVencimiento}</div>
                      </div>
                      <div style={estilosCard.botones.container}>
                        <button style={estilosCard.botones.editar} onClick={() => setEditandoMedicamento(med)}>✏️ Editar</button>
                        <button style={estilosCard.botones.eliminar} onClick={() => handleDeleteMedicamento(med.CodMedicamento)}>🗑️ Eliminar</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: VENTAS */}
        {tabActiva === 'ventas' && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>🛒 Ventas</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <form onSubmit={handleAgregarACarritoVenta} style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
                  <h3>➕ Agregar a Carrito</h3>
                  <input type="date" value={newOrdenVenta.fechaEmision} onChange={(e) => setNewOrdenVenta({...newOrdenVenta, fechaEmision: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <select value={newOrdenVenta.medicamentoSeleccionado} onChange={(e) => setNewOrdenVenta({...newOrdenVenta, medicamentoSeleccionado: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }}>
                    <option value="">Medicamento</option>
                    {medicamentos.filter(m => m.stock > 0).map(m => <option key={m.CodMedicamento} value={m.CodMedicamento}>{m.descripcionMed} (Stock: {m.stock})</option>)}
                  </select>
                  <input type="number" placeholder="Cantidad" min="1" value={newOrdenVenta.cantidadVenta} onChange={(e) => setNewOrdenVenta({...newOrdenVenta, cantidadVenta: parseInt(e.target.value) || 1})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <textarea placeholder="Motivo" value={newOrdenVenta.Motivo} onChange={(e) => setNewOrdenVenta({...newOrdenVenta, Motivo: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', minHeight: '50px', marginBottom: '10px' }} />
                  <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>➕ Agregar</button>
                </form>

                <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '2px solid #0070f3' }}>
                  <h3 style={{ color: '#0070f3' }}>🛒 Carrito ({carritoVenta.length})</h3>
                  {carritoVenta.length === 0 ? <p style={{ color: '#999' }}>Vacío</p> : (
                    <>
                      {carritoVenta.map((item, idx) => (
                        <div key={idx} style={{ padding: '12px', backgroundColor: 'white', marginBottom: '10px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <strong>{item.descripcionMed}</strong>
                            <div style={{ fontSize: '0.9em', color: '#666' }}>{item.cantidadRequerida} × S/{item.precioUnitario} = S/{(item.cantidadRequerida * item.precioUnitario).toFixed(2)}</div>
                          </div>
                          <button onClick={() => handleEliminarDelCarritoVenta(item.CodMedicamento)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>🗑️</button>
                        </div>
                      ))}
                      <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '2px solid #0070f3', fontSize: '18px', fontWeight: 'bold', color: '#0070f3', textAlign: 'right', marginBottom: '15px' }}>
                        Total: S/{calcularTotalCarritoVenta()}
                      </div>
                      <button onClick={handleGuardarOrdenVenta} style={{ width: '100%', padding: '12px', backgroundColor: '#0070f3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>✅ Guardar Orden</button>
                    </>
                  )}
                </div>
              </div>

              <div>
                <h3>Órdenes de Venta ({ordenesVenta.length})</h3>
                <div style={{ maxHeight: '750px', overflowY: 'auto' }}>
                  {ordenesVenta.map(orden => (
                    <div key={orden.NroOrdenVta} style={estilosCard.base}>
                      <div style={estilosCard.encabezado}>Orden #{orden.NroOrdenVta}</div>
                      <div style={estilosCard.detalles}>
                        <div>📅 {orden.fechaEmision}</div>
                        <div>📌 {orden.Motivo}</div>
                        <div>📊 {orden.Situacion}</div>
                      </div>
                      <button onClick={() => fetchDetalleOrdenVenta(orden.NroOrdenVta)} style={estilosCard.botones.ver}>👁️ Detalles</button>
                    </div>
                  ))}
                </div>

                {detalleOrdenVentaId && (
                  <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e8f4f8', borderRadius: '8px', border: '2px solid #17a2b8' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <h4 style={{ color: '#17a2b8' }}>📦 Orden #{detalleOrdenVentaId}</h4>
                      <button onClick={() => setDetalleOrdenVentaId(null)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>✕</button>
                    </div>
                    {detalleOrdenVentaData.map((d, i) => (
                      <div key={i} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px', borderLeft: '4px solid #17a2b8' }}>
                        <strong>{d.descripcionMed}</strong>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>Cantidad: {d.cantidadRequerida}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: COMPRAS */}
        {tabActiva === 'compras' && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>📦 Compras</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                <form onSubmit={handleAgregarACarritoCompra} style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '1px solid #ddd', marginBottom: '20px' }}>
                  <h3>➕ Agregar a Carrito</h3>
                  <input type="date" value={newOrdenCompra.fechaEmision} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, fechaEmision: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <select value={newOrdenCompra.CodLab} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, CodLab: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }}>
                    <option value="">Laboratorio</option>
                    {laboratorios.map(l => <option key={l.CodLab} value={l.CodLab}>{l.razonSocial}</option>)}
                  </select>
                  <input type="text" placeholder="Nro Factura" value={newOrdenCompra.NroFacturaProv} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, NroFacturaProv: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <select value={newOrdenCompra.medicamentoSeleccionado} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, medicamentoSeleccionado: e.target.value})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }}>
                    <option value="">Medicamento</option>
                    {medicamentos.map(m => <option key={m.CodMedicamento} value={m.CodMedicamento}>{m.descripcionMed}</option>)}
                  </select>
                  <input type="number" placeholder="Cantidad" min="1" value={newOrdenCompra.cantidadCompra} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, cantidadCompra: parseInt(e.target.value) || 1})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <input type="number" placeholder="Precio" step="0.01" value={newOrdenCompra.precioCompra} onChange={(e) => setNewOrdenCompra({...newOrdenCompra, precioCompra: parseFloat(e.target.value)})} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', width: '100%', marginBottom: '10px' }} />
                  <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>➕ Agregar</button>
                </form>

                <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '2px solid #28a745' }}>
                  <h3 style={{ color: '#28a745' }}>📦 Carrito ({carritoCompra.length})</h3>
                  {carritoCompra.length === 0 ? <p style={{ color: '#999' }}>Vacío</p> : (
                    <>
                      {carritoCompra.map((item, idx) => (
                        <div key={idx} style={{ padding: '12px', backgroundColor: 'white', marginBottom: '10px', borderRadius: '6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <strong>{item.descripcion}</strong>
                            <div style={{ fontSize: '0.9em', color: '#666' }}>{item.cantidad} × S/{item.precio} = S/{(item.cantidad * item.precio).toFixed(2)}</div>
                          </div>
                          <button onClick={() => handleEliminarDelCarritoCompra(item.CodMedicamento)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>🗑️</button>
                        </div>
                      ))}
                      <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '2px solid #28a745', fontSize: '18px', fontWeight: 'bold', color: '#28a745', textAlign: 'right', marginBottom: '15px' }}>
                        Total: S/{calcularTotalCarritoCompra()}
                      </div>
                      <button onClick={handleGuardarOrdenCompra} style={{ width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>✅ Guardar Orden</button>
                    </>
                  )}
                </div>
              </div>

              <div>
                <h3>Órdenes de Compra ({ordenesCompra.length})</h3>
                <div style={{ maxHeight: '750px', overflowY: 'auto' }}>
                  {ordenesCompra.map(orden => (
                    <div key={orden.NroOrdenC} style={estilosCard.base}>
                      <div style={estilosCard.encabezado}>Compra #{orden.NroOrdenC}</div>
                      <div style={estilosCard.detalles}>
                        <div>🏭 {orden.razonSocial || 'Lab'}</div>
                        <div>📅 {orden.fechaEmision}</div>
                        <div>💰 Total: S/{orden.Total}</div>
                        <div>📊 {orden.Situacion}</div>
                      </div>
                      <button onClick={() => fetchDetalleOrdenCompra(orden.NroOrdenC)} style={estilosCard.botones.ver}>👁️ Detalles</button>
                    </div>
                  ))}
                </div>

                {detalleOrdenCompraId && (
                  <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f8e8', borderRadius: '8px', border: '2px solid #28a745' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                      <h4 style={{ color: '#28a745' }}>📦 Compra #{detalleOrdenCompraId}</h4>
                      <button onClick={() => setDetalleOrdenCompraId(null)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>✕</button>
                    </div>
                    {detalleOrdenCompraData.map((d, i) => (
                      <div key={i} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px', borderLeft: '4px solid #28a745' }}>
                        <strong>{d.descripcion}</strong>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>Cantidad: {d.cantidad} | Precio: S/{d.precio} | Subtotal: S/{(d.cantidad * d.precio).toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB: REPORTES */}
        {tabActiva === 'reportes' && (
          <div>
            <h2 style={{ marginBottom: '20px' }}>📊 Reportes</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ padding: '20px', backgroundColor: '#fff3cd', borderRadius: '8px', border: '1px solid #ffc107' }}>
                <h3 style={{ color: '#856404' }}>⚠️ Stock Bajo (&lt; 20)</h3>
                {reporteStockBajo.length === 0 ? <p>Todo OK</p> : (
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {reporteStockBajo.map(med => (
                      <div key={med.CodMedicamento} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px' }}>
                        <strong>{med.descripcionMed}</strong>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>Stock: {med.stock}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ padding: '20px', backgroundColor: '#f8d7da', borderRadius: '8px', border: '1px solid #f5c6cb' }}>
                <h3 style={{ color: '#721c24' }}>🗓️ Por Vencer</h3>
                {reportePorVencer.length === 0 ? <p>Todo OK</p> : (
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {reportePorVencer.map(med => (
                      <div key={med.CodMedicamento} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px' }}>
                        <strong>{med.descripcionMed}</strong>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>Vence: {med.fechaVencimiento}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ padding: '20px', backgroundColor: '#d1ecf1', borderRadius: '8px', border: '1px solid #bee5eb', gridColumn: '1 / -1' }}>
                <h3 style={{ color: '#0c5460' }}>📈 Ventas de Hoy</h3>
                {reporteVentasHoy.length === 0 ? <p>Sin ventas</p> : (
                  <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                    {reporteVentasHoy.map((orden, idx) => (
                      <div key={idx} style={{ padding: '10px', backgroundColor: 'white', marginBottom: '8px', borderRadius: '4px' }}>
                        <strong>Orden #{orden.NroOrdenVta}</strong>
                        <div style={{ fontSize: '0.9em', color: '#666' }}>Motivo: {orden.Motivo} | Situación: {orden.Situacion}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
