# portada-comercial Specification

## Purpose
TBD - created by archiving change redisenar-sitio-calvy. Update Purpose after archive.
## Requirements
### Requirement: Estructura de la portada
La portada (`/`) SHALL presentar, en este orden:
1. header
2. hero
3. franja de 4 colores
4. Servicios (`#servicios`)
5. galería (`#trabajos`)
6. Cómo trabajamos (`#proceso`)
7. Nosotros (`#nosotros`)
8. Herramientas propias (`#herramientas`)
9. Cotizar (`#cotizar`)
10. franja de 4 colores
11. pie

Los textos SHALL seguir el diseño `doc/Calvy · logo y sitio calvy.pe.html` con las adaptaciones de este spec.

#### Scenario: Navegación por anclas
- **WHEN** el visitante hace clic en "Servicios", "Trabajos", "Cómo trabajamos" o "Nosotros" en el header
- **THEN** la página se desplaza a la sección correspondiente

#### Scenario: Botón Cotizar del header
- **WHEN** el visitante hace clic en "Cotizar" en el header
- **THEN** la página se desplaza a `#cotizar`

#### Scenario: Herramientas antes de Cotizar
- **WHEN** el visitante baja desde Nosotros
- **THEN** encuentra Herramientas propias y, a continuación, Cotizar

### Requirement: Sin datos no verificados
La portada MUST NOT mostrar cifras, placeholders entre corchetes, logos o nombres de clientes, rubros de clientes, testimonios ni plazos de respuesta en horas o días.

#### Scenario: Contenido publicado sin placeholders
- **WHEN** se compila el sitio
- **THEN** ningún HTML generado contiene el texto `[N]`, `[Cliente`, `[correo]`, `[Distrito]`, `[Razón social]` ni `RUC [`

#### Scenario: Sin sección de clientes
- **WHEN** el visitante recorre la portada
- **THEN** no existe ninguna sección "Trabajamos con empresas de" ni logos de marcas de terceros

### Requirement: Hero
El hero SHALL mostrar el eyebrow "Merchandising corporativo y BTL · Lima", el titular "Merch y activaciones que ponen tu marca en manos de tu público.", un subtítulo sin mencionar cobertura nacional, el CTA principal "Cotiza por WhatsApp" y el CTA secundario "Ver trabajos" (a `#trabajos`), junto a un collage de 3 ilustraciones (kit, activación, polo) con las formas decorativas del isotipo.

#### Scenario: CTA principal del hero
- **WHEN** el visitante pulsa "Cotiza por WhatsApp" en el hero
- **THEN** se abre `https://wa.me/51980026335` con el mensaje "Hola, quiero cotizar con Calvy"

#### Scenario: Sin prueba numérica
- **WHEN** el visitante ve el hero
- **THEN** bajo los CTA no aparece ninguna línea con cantidad de empresas, años o cobertura

### Requirement: Servicios
La sección Servicios SHALL mostrar dos tarjetas: "Merch corporativo" (borde superior amarillo, con 5 líneas: regalos corporativos, kits de bienvenida, merch para eventos, textiles y artículos promocionales) y "BTL y activaciones" (borde superior verde, con 4 líneas: activaciones de marca, sampling, stands y ferias, material POP). Cada línea lleva una miniatura ilustrada. Debajo SHALL ir una franja con los 4 servicios transversales: Diseño, Muestra previa, Logística ("Entregamos en Lima; envíos a provincias a coordinar") y Seguimiento.

#### Scenario: Cotizar por tipo de servicio
- **WHEN** el visitante pulsa "Cotizar merch por WhatsApp →" o "Cotizar BTL por WhatsApp →"
- **THEN** se abre WhatsApp al +51 980 026 335 con el mensaje "Hola, quiero cotizar merch corporativo" o "Hola, quiero cotizar una activación BTL", según corresponda

### Requirement: Galería de capacidades con filtro
La sección `#trabajos` SHALL titularse "Lo que podemos hacer por ti" y mostrar 6 tarjetas (kits de bienvenida, activación en centro comercial, regalos de fin de año, stand para feria, polos y casacas bordados, sampling en punto de venta). Cada tarjeta lleva ilustración, etiqueta Merch o BTL, título, una línea descriptiva y el enlace "Cotizar esto →" a WhatsApp con el mensaje "Hola, quiero cotizar <título en minúsculas>". El grupo de botones Todos/Merch/BTL SHALL filtrar las tarjetas.

#### Scenario: Filtrar por BTL
- **WHEN** el visitante pulsa "BTL"
- **THEN** se muestran solo las 3 tarjetas BTL, el botón "BTL" queda con `aria-pressed="true"` y los otros con `"false"`

#### Scenario: Sin JavaScript
- **WHEN** el navegador no ejecuta JavaScript
- **THEN** se muestran las 6 tarjetas

#### Scenario: Sin datos de casos
- **WHEN** el visitante ve una tarjeta
- **THEN** no aparecen los campos "Necesidad", "Resultado" ni el nombre o rubro de un cliente

### Requirement: Cómo trabajamos
La sección `#proceso`, sobre fondo marino, SHALL listar 5 pasos numerados dentro de formas del isotipo: Brief, Propuesta ("Te enviamos cotización y propuesta de diseño."), Muestra, Producción y Entrega.

#### Scenario: Pasos sin plazos
- **WHEN** el visitante lee el paso Propuesta
- **THEN** el texto no menciona horas ni días

### Requirement: Nosotros
La sección `#nosotros` SHALL mostrar la ilustración del equipo, el título "Somos Calvy" y dos párrafos cualitativos sobre qué hace Calvy y cómo trabaja (muestra antes de producir, seguimiento del pedido), sin años ni cantidades.

#### Scenario: Texto sin cifras
- **WHEN** el visitante lee Nosotros
- **THEN** no aparecen números de años, clientes ni proyectos

### Requirement: Pie de página
El pie SHALL mostrar:
- el logo en negativo;
- la frase "Merch y activaciones BTL para empresas, de la idea a la entrega.";
- el bloque Contacto: `contacto@calvy.pe` como `mailto:`, "WhatsApp +51 980 026 335" como enlace y "Lima, Perú";
- el bloque "Productos de Calvy", con un enlace "<Nombre> →" por cada app de `APPS`: "Planeo →" a `https://planeo.calvy.pe` y "Luquitas →" a `https://finanzas.calvy.pe`;
- el copyright con el año de compilación;
- el enlace a Privacidad.

El pie MUST NOT mostrar redes sociales, Términos, Libro de reclamaciones ni razón social o RUC mientras no existan.

#### Scenario: Año automático
- **WHEN** se compila el sitio en 2027
- **THEN** el pie dice "© 2027 Calvy"

#### Scenario: Apps en el pie
- **WHEN** el visitante mira el bloque "Productos de Calvy"
- **THEN** ve los enlaces "Planeo →" y "Luquitas →" a sus URL

### Requirement: Marca y sistema visual
El sitio SHALL usar el logo del kit `doc/calvy-logo-web` (horizontal a color en el header y en negativo en el pie), la paleta marino `#1B2441`, coral `#F26B4A`, amarillo `#F5B83D`, verde `#2A9D8F`, crema `#F7F3EC`, texto secundario `#475569`, Space Grotesk 700 para títulos e Inter para texto, con fuentes servidas desde el propio sitio. Las formas del isotipo (cuarto de círculo, círculo, cuadrado redondeado y media luna) SHALL usarse como viñetas de eyebrow, iconos de servicios transversales y fondos de los números del proceso.

#### Scenario: Fuentes sin terceros
- **WHEN** se carga la portada
- **THEN** no se hace ninguna petición a `fonts.googleapis.com` ni a `fonts.gstatic.com`

### Requirement: Diseño responsive y móvil primero
La portada SHALL adaptarse desde 360 px hasta 1440 px. En pantallas menores de 768 px, el header SHALL mostrar el logo y un menú hamburguesa, las tarjetas pasan a una columna y SHALL haber un botón flotante de WhatsApp siempre visible.

#### Scenario: Menú en móvil
- **WHEN** el visitante en un móvil de 390 px abre el menú hamburguesa y elige "Servicios"
- **THEN** el menú se cierra y la página se desplaza a `#servicios`

#### Scenario: WhatsApp flotante
- **WHEN** el visitante en móvil se desplaza por cualquier sección
- **THEN** el botón flotante de WhatsApp sigue visible y abre el chat con el mensaje general

#### Scenario: Sin desbordamiento horizontal
- **WHEN** la portada se muestra a 360 px de ancho
- **THEN** no aparece barra de desplazamiento horizontal

### Requirement: Accesibilidad AA
Todo texto SHALL cumplir un contraste de al menos 4,5:1 (3:1 si es texto grande). El texto sobre verde `#2A9D8F` SHALL ser marino. Los elementos interactivos SHALL medir al menos 44×44 px, tener foco visible y poder usarse con teclado. Las ilustraciones con contenido SHALL tener `alt` descriptivo y las decorativas, `aria-hidden` o `alt=""`. El documento SHALL tener `lang="es"` y un único `h1`.

#### Scenario: Badge BTL legible
- **WHEN** se mide el contraste de la etiqueta "BTL" de la galería
- **THEN** es de al menos 4,5:1

#### Scenario: Navegación con teclado
- **WHEN** el visitante recorre la portada con Tab
- **THEN** cada enlace, botón y campo recibe el foco en orden lógico con un indicador visible

### Requirement: Rendimiento
La portada SHALL pesar menos de 500 KB en la carga inicial (sin contar el analytics), con imágenes en WebP o SVG, carga diferida de las imágenes bajo el pliegue y menos de 5 KB de JavaScript propio.

#### Scenario: Lighthouse móvil
- **WHEN** se ejecuta Lighthouse en modo móvil sobre la portada desplegada
- **THEN** el puntaje de Performance es de al menos 90 y el de Accessibility de al menos 95

