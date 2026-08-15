# 🚀 Space4Build — Web Platform

Plataforma web oficial de **Space4Build**, comunidad global independiente de builders, desarrolladores y creadores tecnológicos enfocados en desarrollo de software, inteligencia artificial, sistemas descentralizados e impacto social en el territorio.

---

## 📁 Estructura del Proyecto

```text
WebS4B/
├── index.html                  # Landing page principal (Hero, Programas, Eventos, Impacto, Comunidad)
├── actividades.html            # Subpágina interactiva (Mapa Global HUD, Registro de Actividades)
├── README.md                   # Documentación y guía de desarrollo / mantenimiento
├── guia.md                     # Documento maestro con recopilación de contenidos y directrices
├── assets/
│   └── img/
│       ├── Cuadrado.png        # Logo cuadrado oficial
│       ├── Redondo.png         # Logo redondo oficial (Favicon)
│       ├── rectangular.png     # Logo horizontal oficial (Navbar y Footer)
│       ├── hero-banner.jpg     # Imagen de cabecera en Landing Page
│       └── map.jfif            # Imagen base de alta resolución del mapa mundial
├── css/
│   ├── main.css                # Variables globales, reset, scanlines CRT, fuentes y utilidades HUD
│   ├── components.css          # Componentes de la landing page (Navbar, Hero, Cards, Footer, Botones)
│   ├── impacto-mapa.css        # Estilos específicos de actividades.html, mapa interactivo y animaciones
│   └── hero-glow.css           # Efectos de esferas y resplandores de fondo
└── js/
    ├── main.js                 # Comportamientos globales (Navbar scroll, menú móvil hamburguesa)
    ├── filter-programs.js      # Filtro interactivo de programas en index.html
    ├── stats-counter.js        # Animación de conteo ascendente en contadores numéricos
    ├── data-actividades.js     # Repositorio central de datos de actividades y ciudades
    └── actividades-app.js      # Motor interactivo de actividades.html (Pan/Zoom SVG, Nodos, Feed)
```

---

## 🎨 Sistema de Diseño y Filosofía Visual

- **Estilo:** *Cyberpunk / Synthwave / Hacker Underground*
- **Paleta de Colores Principal:**
  - Fondo profundo: `#080C14`
  - Azul Cyber / Tarjetas: `#0D1527`
  - Acento Eléctrico (Cian): `#00E5FF`
  - Acento Neón (Magenta): `#FF007A`
  - Acento Alerta (Ámbar / Oro): `#FFD600`
  - Acento Terminal (Verde Neón): `#00FF9C`
- **Tipografías:**
  - Display / Títulos: **Orbitron** (Google Fonts)
  - HUD / Metadata / Terminal: **Space Mono** (Google Fonts)
  - Cuerpo / Lectura fluida: **Inter** (Google Fonts)
- **Ingeniería:** *Vanilla Engineering Only* (HTML5 semántico, CSS3 nativo con CSS Custom Properties, JavaScript ES6+ sin librerías pesadas ni frameworks).

---

## 🗺️ Guía del Mapa Interactivo y Sistema de Nodos

El mapa en `actividades.html` funciona mediante un sistema de **dos capas sincronizadas en un único SVG (`viewBox="0 0 1000 500"`)**:
1. **Fondo:** Imagen `assets/img/map.jfif` escalada e integrada mediante `<image>`.
2. **Capa Interactiva:** Nodos SVG con soporte nativo de **Pan & Zoom** (drag, rueda del mouse, botones HUD y gestos táctiles en móvil).

### 1. Comportamiento Visual de los Nodos (UX On-Demand)
- **En reposo:** Los nodos se muestran como **puntos blancos discretos** (`glow-node`) sin texto ni sobrecarga visual.
- **Al interactuar (clic / tap / filtro):**
  1. El nodo seleccionado se ilumina con **resplandor cian activo**.
  2. Se revela el **nombre de la ciudad** (`node-label`).
  3. Se proyectan en órbita pequeños **satélites de colores** que indican qué tipos de actividades se han realizado allí.
  4. **Sin duplicados de color:** Si una ciudad tiene múltiples actividades de una misma categoría (por ejemplo, 3 meetups), solo se muestra 1 satélite de ese color.

---

### 2. Colores por Categoría de Actividad

| Categoría | Color | Código Hex | Descripción |
| :--- | :--- | :--- | :--- |
| **Meetup** | 🔵 Cian Eléctrico | `#00E5FF` | Encuentros comunitarios, live coding y charlas mensuales. |
| **Hackathon** | 🔴 Magenta / Hot Pink | `#FF007A` | Maratones de código abierto y competencias de desarrollo. |
| **Conferencia** | 🟡 Ámbar / Oro | `#FFD600` | Cumbres técnicas, conferencias globales y side-events. |
| **Workshop** | 🟣 Púrpura | `#8B5CF6` | Talleres prácticos de formación, bootcamps y alfabetización. |
| **Networking** | 🟢 Verde Neón | `#00FF9C` | Cenas de builders, vinculación estratégica y espacios DAO. |

---

## 🛠️ ¿Cómo Agregar Nuevas Ciudades y Actividades?

Para incorporar una nueva ubicación o actividad al sistema, sigue estos **3 pasos**:

### Paso 1: Registrar las Actividades en `js/data-actividades.js`

Abre el archivo `js/data-actividades.js` y añade el objeto de la actividad en el array `actividadesData`:

```javascript
{
  id: "buenos-aires-hackathon-2026",
  title: "Hackathon Web3 Buenos Aires",
  location: "Buenos Aires, Argentina",
  locationKey: "buenos-aires", // Identificador único de la ciudad (slug)
  flag: "🇦🇷",
  category: "Hackathon",
  categoryKey: "hackathon",     // Valores: meetup | hackathon | conference | workshop | networking
  year: "2026",
  coordinates: { cx: 286, cy: 375 },
  description: "Desarrollo intensivo de soluciones abiertas para la comunidad.",
  metrics: "120 Builders | 15 Proyectos | $10k Bounties",
  tags: ["Ethereum", "Open Source", "Solidity", "IA"],
  links: {
    repo: "https://github.com/...",
    txExplorer: "https://explorer..."
  }
}
```

> **Nota:** Si en una ciudad vas a registrar **múltiples actividades**, simplemente repite el mismo `locationKey` en cada una de ellas (por ejemplo, una con `categoryKey: "meetup"` y otra con `categoryKey: "conference"`). El sistema agrupará y desplegará los satélites de color correspondientes automáticamente.

---

### Paso 2: Agregar el Nodo SVG en `actividades.html`

Abre `actividades.html`, ubica la sección `<!-- NODOS BASE -->` dentro de `<svg id="map-svg">` e inserta el siguiente bloque con las coordenadas `cx` y `cy`:

```html
<!-- Buenos Aires, Argentina -->
<circle class="node-ring" data-id="buenos-aires" cx="286" cy="375" r="10" />
<circle class="glow-node" data-id="buenos-aires" cx="286" cy="375" r="2.5" fill="#FFFFFF"
  stroke="rgba(255,255,255,0.4)" stroke-width="1.5" role="button" tabindex="0"
  aria-label="Buenos Aires, Argentina">
  <title>Buenos Aires, Argentina</title>
</circle>
<text class="node-label" data-id="buenos-aires" x="286" y="360">BS. AIRES</text>
```

#### Reglas para las coordenadas:
- **`cx`**: Posición horizontal (Eje X, rango 0–1000).
- **`cy`**: Posición vertical (Eje Y, rango 0–500).
- **`x` en el texto**: Igual a `cx`.
- **`y` en el texto**: `cy - 15` (para que el texto flote sobre el punto).
- **`data-id`**: Debe coincidir exactamente con el `locationKey` definido en `data-actividades.js`.

---

### Paso 3: Agregar el Botón de Filtro en `actividades.html`

En `actividades.html`, dentro del contenedor de navegación `<nav class="filter-bar-scroll">`, agrega el botón chip correspondiente:

```html
<button class="filter-chip" data-filter="buenos-aires">🇦🇷 Buenos Aires</button>
```

¡Listo! Con estos 3 pasos, el mapa y el feed de actividades funcionarán automáticamente de forma sincronizada.

---

## ⚡ Mantenimiento y Buenas Prácticas

1. **Rendimiento:** No agregar librerías externas pesadas (como frameworks JS, Leaflet o Mapbox). Toda la manipulación del mapa y del feed se realiza con JavaScript estándar ultraligero.
2. **Imágenes:** Si se reemplazan logotipos o imágenes en `assets/img/`, conservar los mismos nombres de archivo y formatos para mantener las referencias intactas.
3. **Licencia:** Contenido libre y abierto bajo licencia **CC0 (Dominio Público)**. Iniciativa de arquitectura e infraestructura técnica respaldada por **XPEPROJECTS**.
