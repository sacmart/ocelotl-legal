// app/ocelotl-b2b/privacidad/page.tsx
// Política de privacidad pública de la app Café del Físico B2B.

export const metadata = {
  title: 'Política de Privacidad — Café del Físico B2B',
  description: 'Política de privacidad de la aplicación Café del Físico B2B.',
}

const wrap: React.CSSProperties = { maxWidth: 760, margin: '0 auto', padding: '40px 22px' }
const h2: React.CSSProperties = { fontSize: 18, color: '#2C1A0E', marginTop: 30 }
const nota: React.CSSProperties = {
  background: '#FBF7F0', borderLeft: '3px solid #C67C2A',
  padding: '12px 16px', fontSize: 14, borderRadius: 4,
}

export default function PrivacidadB2B() {
  return (
    <main style={wrap}>
      <h1 style={{ fontSize: 27, borderBottom: '2px solid #C67C2A', paddingBottom: 10, marginBottom: 4 }}>
        Política de Privacidad
      </h1>
      <p style={{ color: '#777', fontSize: 14, marginTop: 0 }}>
        Café del Físico — App B2B · Última actualización: 6 de junio de 2026
      </p>

      <p>
        Esta Política de Privacidad describe cómo <strong>Café del Físico</strong> ("nosotros")
        recopila, usa y protege la información de las cafeterías y negocios ("usted", "el cliente")
        que utilizan la aplicación móvil <strong>Café del Físico B2B</strong> (la "App"). La App es
        una herramienta de uso profesional destinada a clientes mayoristas de café para realizar y
        dar seguimiento a sus pedidos.
      </p>

      <h2 style={h2}>1. Información que recopilamos</h2>
      <p>Recopilamos únicamente la información necesaria para operar el servicio:</p>
      <ul>
        <li><strong>Datos de acceso:</strong> nombre de la cafetería, nombre del usuario (integrante
          del equipo) y un PIN de acceso, utilizados para autenticar el inicio de sesión.</li>
        <li><strong>Datos de contacto del equipo:</strong> nombre, rol y número telefónico (incluido
          WhatsApp) de los integrantes registrados de la cafetería, que el cliente nos proporciona.</li>
        <li><strong>Datos de pedidos:</strong> los pedidos realizados, sus productos, cantidades,
          fechas, estado y montos, así como el historial de compras de la cafetería.</li>
        <li><strong>Datos de inventario (opcional):</strong> si la cafetería cuenta con una báscula
          conectada (IoT), se registran lecturas de peso de café para mostrar el inventario disponible.</li>
      </ul>
      <p>
        La App <strong>no</strong> accede a la agenda de contactos de su teléfono, ni recopila
        ubicación en tiempo real, fotografías, ni datos de salud o financieros sensibles como
        números de tarjeta.
      </p>

      <h2 style={h2}>2. Cómo usamos la información</h2>
      <ul>
        <li>Autenticar el acceso de cada integrante a la cuenta de su cafetería.</li>
        <li>Registrar, procesar y dar seguimiento a los pedidos.</li>
        <li>Mostrar el historial de compras y métricas de consumo de la cafetería.</li>
        <li>Mostrar el inventario de café disponible y, cuando aplique, las lecturas de la báscula.</li>
        <li>Comunicarnos con la cafetería y con los integrantes de su equipo respecto a sus pedidos
          y al servicio, por medios como llamada telefónica o mensajería (incluido WhatsApp).</li>
      </ul>

      <h2 style={h2}>3. Almacenamiento y seguridad</h2>
      <p>
        Los datos se almacenan de forma segura en servidores de Supabase (proveedor de
        infraestructura). El acceso a la información está restringido mediante reglas de seguridad que
        aseguran que cada cafetería solo pueda ver sus propios datos. Los PIN de acceso se almacenan
        cifrados y no son visibles para nosotros ni para terceros.
      </p>

      <h2 style={h2}>4. Compartir información con terceros</h2>
      <p>
        No vendemos ni rentamos su información. Solo compartimos datos con proveedores de
        infraestructura necesarios para operar la App (por ejemplo, el servicio de base de datos y
        autenticación). No usamos su información con fines publicitarios.
      </p>

      <h2 style={h2}>5. Conservación de datos</h2>
      <p>
        Conservamos la información mientras la cafetería mantenga una relación comercial activa con
        Café del Físico. Puede solicitar la eliminación de sus datos escribiéndonos al correo de
        contacto.
      </p>

      <h2 style={h2}>6. Sus derechos</h2>
      <p>
        Usted puede solicitar el acceso, corrección o eliminación de sus datos personales, así como
        revocar el acceso de un integrante de su equipo, contactándonos al correo indicado abajo.
      </p>

      <h2 style={h2}>7. Menores de edad</h2>
      <p>
        La App es una herramienta de uso profesional dirigida a negocios y no está destinada a
        menores de edad.
      </p>

      <h2 style={h2}>8. Cambios a esta política</h2>
      <p>
        Podemos actualizar esta Política de Privacidad ocasionalmente. La fecha de la última
        actualización aparece al inicio de este documento.
      </p>

      <h2 style={h2}>9. Contacto</h2>
      <p>
        Para cualquier duda sobre esta Política de Privacidad o sobre el manejo de sus datos,
        contáctenos en:
      </p>
      <p style={nota}>
        <strong>Café del Físico</strong><br />
        Correo: cafedelfisico84@gmail.com<br />
        Av. Francisco Sarabia 721-A, Zona Centro, C.P. 34000,<br />
        Victoria de Durango, Durango, México
      </p>
    </main>
  )
}
