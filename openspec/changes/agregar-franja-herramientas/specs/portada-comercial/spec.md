## MODIFIED Requirements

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
