// app/page.tsx — índice del sitio legal
import Link from 'next/link'

const wrap: React.CSSProperties = { maxWidth: 760, margin: '0 auto', padding: '40px 22px' }

export default function Home() {
  return (
    <main style={wrap}>
      <h1 style={{ fontSize: 26, borderBottom: '2px solid #C67C2A', paddingBottom: 10 }}>
        Documentación legal
      </h1>
      <p>
        Aquí encontrarás las políticas de privacidad y términos de uso de las aplicaciones de
        Café del Físico.
      </p>

      <h2 style={{ fontSize: 18, marginTop: 28 }}>Café del Físico B2B</h2>
      <p style={{ color: '#555', marginTop: 4 }}>
        Aplicación para clientes mayoristas (cafeterías) que realizan y dan seguimiento a sus pedidos.
      </p>
      <ul>
        <li>
          <Link href="/cafedelfisico-b2b/privacidad" style={{ color: '#C67C2A' }}>
            Política de Privacidad
          </Link>
        </li>
      </ul>
    </main>
  )
}
