# paginas-legales Specification

## Purpose
TBD - created by archiving change redisenar-sitio-calvy. Update Purpose after archive.
## Requirements
### Requirement: Política de privacidad
El sitio SHALL publicar `/privacidad`, con el mismo header y pie que la portada, conforme a la Ley N.º 29733 de Protección de Datos Personales del Perú. SHALL indicar quién trata los datos ("Calvy"), qué datos recoge el formulario, la finalidad (responder la solicitud de cotización y dar seguimiento comercial), que no se ceden a terceros salvo los proveedores técnicos de envío de correo y hosting, el plazo de conservación, cómo ejercer los derechos ARCO escribiendo a `contacto@calvy.pe` y la fecha de última actualización. MUST NOT mostrar placeholders de razón social ni RUC.

#### Scenario: Acceso desde el pie
- **WHEN** el visitante pulsa "Privacidad" en el pie
- **THEN** se abre `/privacidad` con la política completa

#### Scenario: Derechos ARCO
- **WHEN** el visitante busca cómo eliminar sus datos
- **THEN** la página indica escribir a `contacto@calvy.pe`

### Requirement: Página no encontrada
El sitio SHALL servir una página 404 con la marca, el mensaje "No encontramos esta página" y enlaces a la portada y a WhatsApp.

#### Scenario: Ruta inexistente
- **WHEN** el visitante abre `/no-existe`
- **THEN** recibe un estado 404 con esa página

