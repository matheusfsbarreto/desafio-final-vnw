import './globals.css'

export const metadata = {
  title: 'SOS Abrigos — Enchentes',
  description: 'Sistema de localização de abrigos em situação de enchente',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}