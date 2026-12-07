# 🚀 Space4Build — Web Platform

> 🌐 **Idioma / Language:** **Español** · [English](README.en.md)

Plataforma web oficial de **Space4Build** ([www.space4build.xyz](https://www.space4build.xyz/)), comunidad global abierta e independiente de builders, desarrolladores y creadores tecnológicos enfocada en apertura tecnológica, trayectoria internacional y colaboración empresarial.

---

## 📁 Estructura del Proyecto

```text
WebS4B/
├── index.html                  # Portada principal (Hero, Zona Builder, Eventos, Colaboraciones, Comunidad)
├── actividades/
│   └── index.html              # Impacto Global: Mapa interactivo (Leaflet), Activity Log y Reportes On-Chain
├── actividades.html            # Redirección automática a /actividades/ (compatibilidad con enlaces antiguos)
├── modo-beta/
│   └── index.html              # Página en construcción para la próxima hackathon (Modo Beta)
├── README.md                   # Documentación general (Español)
├── README.en.md                # Documentación general (English)
├── CONTRIBUTING.md             # Guía de contribución y estándares de código/seguridad
├── AGENTS.md                   # Contexto arquitectónico e invariantes para agentes de IA
├── LICENSE                     # Licencia abierta CC0 1.0 Universal
├── robots.txt                  # Reglas de indexación para buscadores
├── sitemap.xml                 # Mapa de URLs públicas para SEO
├── assets/
│   └── img/
│       ├── Cuadrado.png        # Logo cuadrado oficial (Open Graph)
│       ├── Redondo.png         # Logo redondo oficial (Favicon)
│       ├── rectangular.png     # Logo horizontal oficial (Navbar y Footer)
│       ├── hero-banner.jpg     # Imagen principal del Hero
│       ├── modo-beta-hackathon.jpg # Banner de Modo Beta Hackathon
│       ├── activities/         # Fotos de portada 16:9 de cada actividad en ACTIVITY_LOG
│       └── reportes/           # Portadas de los reportes públicos en ONCHAIN_TRANSPARENCY
├── css/
│   ├── main.css                # Variables globales, reset, espaciado, scanlines CRT y utilidades
│   ├── components.css          # Navbar unificado, Hero, Zona Builder, Eventos, Carrusel, Comunidad, Footer
│   ├── impacto-mapa.css        # Estilos de /actividades/, mapa Leaflet oscuro, fichas y sección On-Chain
│   └── hero-glow.css           # Esferas y resplandores de fondo
└── js/
    ├── main.js                 # Navbar scroll, scroll-spy activo, menú móvil, toasts de Comunidad y Modo Beta
    ├── filter-programs.js      # Filtro interactivo por áreas en Zona Builder
    ├── stats-counter.js        # Animación ascendente de contadores (lee el atributo data-counter)
    ├── partners-carousel.js    # Carrusel infinito de colaboraciones (auto-scroll, flechas, drag y touch)
    ├── data-actividades.js     # Repositorio central de actividades y ciudades (lat/lng, imagen, enlace)
    └── actividades-app.js      # Controlador de /actividades/ (Leaflet, clusters, chips automáticos y feed)
```

---

## 🎨 Sistema de Diseño

- **Estilo:** *Cyberpunk / Dark HUD*
- **Paleta Principal:**
  - Fondo profundo: `#080C14`
  - Tarjetas: `#0D1420`
  - Cian eléctrico: `#00E5FF`
  - Magenta neón: `#FF1FB0` / `#FF007A`
  - Ámbar / Oro: `#FFD600`
  - Verde neón: `#00FF9C`
- **Tipografías:** **Orbitron** (títulos), **Space Mono** (HUD / etiquetas / botones), **Inter** (lectura).
- **Stack:** HTML5 semántico, CSS3 nativo y JavaScript vanilla + **Leaflet 1.9.4** y **Leaflet.markercluster 1.5.3** (vía CDN) únicamente en `/actividades/`.

---

## 🗺️ Mapa Interactivo y Registro de Actividades (`/actividades/`)

El mapa en `actividades/index.html` funciona con **Leaflet + tiles gratuitos de OpenStreetMap** estilizados en modo oscuro cyberpunk vía CSS, con **clustering automático** para agrupar ciudades cercanas y desplegarlas al hacer zoom o clic.

### Colores por Categoría (`categoryKey`)

| Categoría | `categoryKey` | Color | Uso |
| :--- | :--- | :--- | :--- |
| **Meetup** | `meetup` | `#00E5FF` (Cian) | Encuentros comunitarios, live coding y charlas. |
| **Hackathon** | `hackathon` | `#FF007A` (Magenta) | Hackathons y maratones de construcción. |
| **Conferencia** | `conference` | `#FFD600` (Ámbar) | Conferencias, Tech Weeks y jornadas híbridas. |
| **Workshop** | `workshop` | `#8B5CF6` (Púrpura) | Talleres técnicos y sesiones prácticas. |
| **Networking** | `networking` | `#00FF9C` (Verde) | Encuentros de builders y alianzas. |

---

### 🛠️ Cómo Agregar una Nueva Actividad o Ciudad (1 solo paso)

No hace falta editar HTML ni calcular píxeles: los **marcadores del mapa** y los **botones de filtro superiores** se generan automáticamente leyendo `js/data-actividades.js`.

1. Guarda la foto de portada (recomendado `.jpeg` o `.webp`, ~120–250 KB) en `assets/img/activities/`.
2. Agrega un objeto en el arreglo `actividadesData` dentro de `js/data-actividades.js`:

```javascript
{
  id: "ciudad-evento-2026",
  title: "Nombre de la actividad",
  location: "Ciudad, País",
  locationKey: "ciudad",         // Slug único por ciudad (si repites ciudad, usa el mismo)
  cityLabel: "Ciudad",           // Texto corto para el chip de filtro
  flag: "🇨🇴",
  category: "Conferencia",
  categoryKey: "conference",     // meetup | hackathon | conference | workshop | networking
  year: "2026",
  lat: 6.2442,                   // Latitud real
  lng: -75.5812,                 // Longitud real
  description: "Resumen breve de la actividad y participación de Space4Build.",
  image: "/assets/img/activities/mi-foto.jpeg",
  url: "https://x.com/space4build/status/..."
}
```

- Si una ficha tiene `url`, **toda la tarjeta** funciona como enlace hacia la evidencia.
- Si `image` se deja vacío `""` o falla al cargar, se muestra una portada cyberpunk de respaldo automáticamente.

---

## 📄 Reportes de Transparencia (`ONCHAIN_TRANSPARENCY`)

La sección inferior de `actividades/index.html` muestra los reportes públicos y documentación de transparencia (Arequipa Blockchain Week, Medellín Blockchain Week, ConnETH Latam y La Causathon), con portadas almacenadas en `assets/img/reportes/` y enlaces directos a sus publicaciones públicas.

---

## 🤝 Carrusel de Colaboraciones y Contadores del Hero

- **Logos de colaboraciones (`index.html` → `#colaboraciones`):** Para sustituir un nombre por un logo real, guarda la imagen (PNG/SVG/WEBP con fondo transparente) en `assets/img/colaboraciones/` y reemplaza `<span class="partner-placeholder">...</span>` por:
  ```html
  <img src="assets/img/colaboraciones/logo.png" alt="Nombre" class="partner-logo-img" loading="lazy">
  ```
- **Contadores del Hero (`index.html` → `.hero-stats`):** Al cambiar un número (`3`, `+50`, `+30`), actualiza **tanto el texto visible como el atributo `data-counter="..."`** para que `js/stats-counter.js` anime hasta el valor correcto.

---

## 🔍 SEO y Vista Previa al Compartir

- `index.html` y `actividades/index.html` incluyen `canonical`, Open Graph (`og:*`), Twitter/X Cards y `theme-color`. La portada agrega datos estructurados **JSON-LD** (`Organization`).
- Imagen de preview: `assets/img/Redondo.png` (`512×512`, < 300 KB, requisito de WhatsApp).
- `robots.txt` y `sitemap.xml` en la raíz; `/modo-beta/` está marcado `noindex, nofollow`.

---

## 🔒 Seguridad

- Sin backend, formularios ni datos sensibles: sitio 100% estático.
- Recursos CDN externos protegidos con **Subresource Integrity** (`integrity="sha384-..."`), `crossorigin="anonymous"` y `referrerpolicy="no-referrer"`.
- Contenido dinámico generado con APIs seguras del DOM (`createElement` + `textContent`), sin `innerHTML` con datos ni handlers inline (`onclick`, `onerror`).
- Enlaces dinámicos validados (`https://`, `http://` o `/`) y todo `target="_blank"` con `rel="noopener noreferrer"`.
- Reglas completas para colaboradores en [AGENTS.md](AGENTS.md#3-reglas-estrictas-de-seguridad-y-calidad-invariantes).

---

## 💻 Ejecutar en Local

El sitio usa rutas desde la raíz (`/css/...`, `/actividades/`), así que debe servirse con un servidor HTTP (no con `file://`):

```bash
npx serve .              # Node.js
python -m http.server    # Python
```

O con la extensión **Live Server** de VS Code. Antes de hacer commit, valida la sintaxis JS:

```bash
for f in js/*.js; do node --check "$f"; done
```

---

## 🚀 Despliegue

- **Hosting:** DigitalOcean App Platform (`webspace4buildoficial`, static site).
- **Dominio:** `https://www.space4build.xyz/` (y `https://space4build.xyz/`).
- **Deploy automático:** Activado en la rama `main` (`deploy_on_push: true`). Cada `git push origin main` publica los cambios en ~1 minuto.

---

## 🤝 Contribuir (Humanos y Agentes de IA)

Este proyecto es **open source** y está preparado para recibir contribuciones tanto de desarrolladores como de agentes de IA:

- Lee **[CONTRIBUTING.md](CONTRIBUTING.md)** para conocer el flujo local, estándares de código y checklist de Pull Requests.
- Lee **[AGENTS.md](AGENTS.md)** si trabajas con asistentes o agentes de código (Antigravity, Claude Code, Cursor, Copilot, Codex).

---

## 📜 Licencia

Contenido libre y abierto bajo licencia **[CC0 1.0 Universal](LICENSE)** (Dominio Público). Iniciativa respaldada en arquitectura e infraestructura técnica por **XPEPROJECTS**.
