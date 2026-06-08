// app/layout.tsx — diseño común para todas las páginas legales
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Café del Físico — Documentación legal',
  description: 'Políticas de privacidad y términos de las aplicaciones de Café del Físico.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body
        style={{
          margin: 0,
          fontFamily: '-apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
          color: '#241608',
          background: '#fff',
          lineHeight: 1.65,
        }}
      >
        <header
          style={{
            background: '#2C1A0E',
            color: '#F5EDE2',
            padding: '16px 22px',
          }}
        >
          <div style={{ maxWidth: 760, margin: '0 auto', fontWeight: 700, letterSpacing: 0.5 }}>
            Café del Físico
          </div>
        </header>

        {children}

        <footer
          style={{
            borderTop: '1px solid #eee',
            marginTop: 40,
            padding: '20px 22px',
            color: '#888',
            fontSize: 13,
          }}
        >
          <div style={{ maxWidth: 760, margin: '0 auto' }}>
            © {new Date().getFullYear()} Café del Físico · Victoria de Durango, Durango, México
          </div>
        </footer>
      </body>
    </html>
  )
}
