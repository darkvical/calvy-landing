# herramientas-propias Specification

## Purpose
TBD - created by archiving change agregar-franja-herramientas. Update Purpose after archive.
## Requirements
### Requirement: Sección Herramientas propias
La portada SHALL incluir una sección con id `herramientas`, sin enlace en el menú.
- Eyebrow: "Herramientas propias".
- Título (h2): "Resolvemos cosas pequeñas, también con software".
- Bajada: "Apps simples que hicimos para necesidades puntuales. Gratis y abiertas.".

La sección SHALL tener menos peso visual que Nosotros, con fondo blanco o crema, y MUST NOT incluir botones de cotización ni de WhatsApp.

#### Scenario: Contenido del encabezado
- **WHEN** el visitante llega a la sección
- **THEN** ve el eyebrow, el título y la bajada indicados

#### Scenario: Sin acceso desde el menú
- **WHEN** el visitante abre el menú del header, en escritorio o en móvil
- **THEN** no hay ningún enlace a `#herramientas`

### Requirement: Tarjeta por app
Cada app de la lista `APPS` SHALL mostrarse como una tarjeta con:
- su ícono,
- su nombre como encabezado,
- su descripción,
- un enlace "Abrir ↗" a su URL.

La tarjeta de Planeo SHALL mostrar "Planeo", con mayúscula, y la descripción "Organiza las actividades del día con tu equipo.". Su enlace SHALL apuntar a `https://planeo.calvy.pe`.

La tarjeta de Luquitas SHALL mostrar "Luquitas" y la descripción "Tus cuentas, topes de gasto y metas de ahorro.". Su enlace SHALL apuntar a `https://finanzas.calvy.pe`.

Las tarjetas MUST NOT llevar la mención "by Calvy".

#### Scenario: Dos apps publicadas
- **WHEN** se compila el sitio con Planeo y Luquitas en `APPS`
- **THEN** la sección muestra exactamente dos tarjetas, en ese orden, con los nombres, las descripciones y las URL indicados

#### Scenario: Agregar una app
- **WHEN** se agrega una tercera app a `APPS` y se compila
- **THEN** aparece una tercera tarjeta, sin cambiar el componente

### Requirement: Enlaces a las apps
El enlace de cada tarjeta SHALL abrirse en una pestaña nueva (`target="_blank"` con `rel="noopener"`) y SHALL llevar `data-evento="app-<id>"`, es decir, `app-planeo` y `app-luquitas`. El nombre accesible del enlace SHALL incluir el nombre de la app y avisar que se abre en una pestaña nueva.

#### Scenario: Abrir Planeo
- **WHEN** el visitante hace clic en "Abrir ↗" de Planeo
- **THEN** `https://planeo.calvy.pe` se abre en una pestaña nueva y calvy.pe sigue abierto

#### Scenario: Lector de pantalla
- **WHEN** un lector de pantalla anuncia el enlace de Luquitas
- **THEN** el anuncio incluye "Luquitas" y que se abre en una pestaña nueva

### Requirement: Íconos locales y livianos
Los íconos SHALL servirse desde calvy.pe, copiados de los íconos de 192 px de cada app. MUST NOT cargarse desde los dominios de las apps.

Cada ícono SHALL tener ancho y alto explícitos y cargarse con `loading="lazy"`. Su texto alternativo SHALL ser vacío, porque el nombre de la app está al lado.

#### Scenario: Sin peticiones a otros dominios
- **WHEN** se carga la portada
- **THEN** no hay peticiones a `planeo.calvy.pe` ni a `finanzas.calvy.pe` hasta que el visitante hace clic en un enlace

### Requirement: Disposición responsive
En pantallas de 768 px o más, las tarjetas SHALL mostrarse en una grilla de hasta 3 columnas. En pantallas más angostas SHALL apilarse en una sola columna, sin desborde horizontal a 360 px.

#### Scenario: Móvil
- **WHEN** la portada se ve a 360 px de ancho
- **THEN** las tarjetas se apilan y no hay desplazamiento horizontal

