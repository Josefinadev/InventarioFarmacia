# Sistema de Farmacia - Instrucciones de Instalación

## Base de Datos (MySQL)

1. Instalar MySQL si no está instalado
2. Ejecutar MySQL y crear la base de datos:
```bash
mysql -u root -p
```
3. Ejecutar el script SQL:
```bash
SOURCE bd_Farmacia/schema.sql
```

## Backend (Node.js)

1. Navegar a la carpeta backend:
```bash
cd backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor:
```bash
npm start
# o para desarrollo con auto-reload:
npm run dev
```

El backend estará disponible en: http://localhost:3007

## Frontend (Next.js)

1. Navegar a la carpeta frontend:
```bash
cd frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

El frontend estará disponible en: http://localhost:3000

## Estructura del Proyecto

```
semna 13/
├── bd_Farmacia/
│   └── schema.sql          # Script de creación de base de datos
├── backend/
│   ├── package.json        # Dependencias del backend
│   └── server.js           # Servidor Node.js con API
└── frontend/
    ├── app/
    │   ├── layout.js       # Layout principal
    │   ├── page.js         # Página principal con interfaz
    │   └── globals.css     # Estilos globales
    ├── package.json        # Dependencias del frontend
    └── next.config.js      # Configuración de Next.js
```

## Tablas Implementadas

1. **Laboratorio** - Información de laboratorios
2. **Especialidad** - Tipos de especialidades médicas
3. **TipoMedic** - Tipos de medicamentos (tableta, cápsula, etc.)
4. **Medicamento** - Información completa de medicamentos
5. **OrdenVenta** - Registro de ventas
6. **DetalleOrdenVta** - Detalle de medicamentos vendidos
7. **OrdenCompra** - Registro de compras a laboratorios
8. **DetalleOrdenCompra** - Detalle de medicamentos comprados

## API Endpoints Disponibles

### Medicamentos
- `GET /api/medicamentos` - Listar todos los medicamentos
- `POST /api/medicamentos` - Crear nuevo medicamento

### Órdenes de Venta
- `GET /api/ordenes-venta` - Listar órdenes de venta
- `POST /api/ordenes-venta` - Crear nueva orden de venta

### Detalles de Venta
- `GET /api/detalle-venta/:ordenId` - Obtener detalles de una orden
- `POST /api/detalle-venta` - Agregar detalle a orden

### Datos Relacionados
- `GET /api/laboratorios` - Listar laboratorios
- `GET /api/tipos-medicamento` - Listar tipos de medicamento
- `GET /api/especialidades` - Listar especialidades

## Características Implementadas

### Frontend
- Interfaz responsive con dos paneles principales
- Formulario para agregar medicamentos
- Formulario para crear órdenes de venta
- Lista de medicamentos registrados
- Lista de órdenes de venta
- Lista de laboratorios
- Selectores para tipos de medicamento y especialidades
- Validación de formularios
- Actualización en tiempo real

### Backend
- API REST con Express.js
- Conexión a MySQL
- Validación de datos
- Manejo de errores
- CORS habilitado
- Endpoints para CRUD básico

### Base de Datos
- Relaciones entre tablas implementadas
- Datos de ejemplo incluidos
- Claves primarias y foráneas
- Restricciones de integridad referencial