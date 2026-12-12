# solicitud-cotizacion Specification

## Purpose
TBD - created by archiving change redisenar-sitio-calvy. Update Purpose after archive.
## Requirements
### Requirement: Enlaces de WhatsApp precargados
Todo enlace de cotización por WhatsApp SHALL apuntar a `https://wa.me/51980026335?text=<mensaje codificado>`, abrirse en una pestaña nueva con `rel="noopener"` y llevar el atributo `data-evento="whatsapp-<origen>"` (por ejemplo `hero`, `merch`, `btl`, `galeria`, `cotizar` o `flotante`). El número y la función que arma el enlace SHALL estar definidos en un único lugar del código.

#### Scenario: Mensaje codificado
- **WHEN** se genera el enlace para el mensaje "Hola, quiero cotizar una activación BTL"
- **THEN** el href es `https://wa.me/51980026335?text=Hola%2C%20quiero%20cotizar%20una%20activaci%C3%B3n%20BTL`

### Requirement: Sección Cotizar
La sección `#cotizar` SHALL mostrar el título "¿Tienes un evento, campaña o fin de año en camino?", el texto "Cuéntanos qué necesitas, para quién y para cuándo.", el botón "Escríbenos por WhatsApp", el correo `contacto@calvy.pe` como enlace `mailto:` y el formulario "¿Prefieres un formulario?". MUST NOT prometer un tiempo de respuesta.

#### Scenario: Correo visible
- **WHEN** el visitante pulsa "contacto@calvy.pe"
- **THEN** se abre su cliente de correo con el destinatario `contacto@calvy.pe`

### Requirement: Campos del formulario
El formulario SHALL tener los campos Nombre (obligatorio), Empresa (obligatorio), Correo o teléfono (obligatorio), Qué necesitas (selector obligatorio: Merch, BTL, Ambos), Cantidad aproximada (opcional, placeholder "Ej.: 150 kits"), Fecha requerida (opcional, tipo fecha), Mensaje (opcional) y un campo trampa oculto `website`. Bajo el botón "Enviar solicitud" SHALL aparecer el texto "Al enviar aceptas nuestra política de privacidad", con enlace a `/privacidad`.

#### Scenario: Campos obligatorios vacíos
- **WHEN** el visitante pulsa "Enviar solicitud" con Nombre vacío
- **THEN** el envío no se realiza y se indica el campo faltante de forma accesible

### Requirement: Envío por correo
`POST /api/cotizar` SHALL validar los campos en el servidor (obligatorios presentes; máximo 200 caracteres por campo y 2000 para el mensaje) y enviar con Resend un correo a `contacto@calvy.pe` con el asunto "Cotización web: <Qué necesitas> · <Empresa>" y todos los campos en el cuerpo. Si el contacto es un correo válido, SHALL ponerlo como `reply_to`. La clave de Resend SHALL leerse del secreto `RESEND_API_KEY` y MUST NOT estar en el repositorio.

#### Scenario: Envío correcto con JavaScript
- **WHEN** el visitante completa los obligatorios y envía
- **THEN** llega el correo a `contacto@calvy.pe` y el navegador navega a `/gracias`

#### Scenario: Envío correcto sin JavaScript
- **WHEN** el formulario se envía como POST tradicional y es válido
- **THEN** la función responde con un 303 a `/gracias`

#### Scenario: Datos inválidos en el servidor
- **WHEN** llega un POST sin Empresa
- **THEN** la función no envía correo y responde con 400 (o con un 303 a `/?error=1#cotizar` si no es fetch)

#### Scenario: Bot detectado
- **WHEN** llega un POST con el campo `website` lleno
- **THEN** la función no envía correo y responde como si hubiera tenido éxito

#### Scenario: Falla de Resend
- **WHEN** Resend responde con un error o la clave no está configurada
- **THEN** el visitante ve "No pudimos enviar tu solicitud. Escríbenos por WhatsApp o a contacto@calvy.pe", con ambos enlaces

### Requirement: Página de agradecimiento
`/gracias` SHALL confirmar la recepción ("¡Gracias! Recibimos tu solicitud y te contactaremos pronto."), ofrecer WhatsApp para casos urgentes y un enlace de vuelta al inicio, y llevar `noindex`.

#### Scenario: Página fuera del buscador
- **WHEN** un buscador rastrea `/gracias`
- **THEN** encuentra `<meta name="robots" content="noindex">`

