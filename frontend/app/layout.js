import './globals.css'

export const metadata = {
  title: 'FarmaPro - Sistema de Gestión de Farmacia',
  description: 'Sistema profesional de gestión farmacéutica',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}