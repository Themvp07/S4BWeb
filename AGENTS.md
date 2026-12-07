# AGENTS.md — Guía para Agentes de IA y Automatización

Este documento define la arquitectura, fuentes de verdad, invariantes de seguridad y comandos de verificación para que agentes de IA (Antigravity, Claude Code, Cursor, Codex, Copilot) colaboren en **Space4Build Web Platform** sin introducir regresiones ni código espagueti.

---

## 1. Resumen de Arquitectura

- **Tipo de proyecto:** Sitio estático puro (HTML5 + CSS3 + JavaScript ES6+ vanilla, sin bundler ni `package.json`).
- **Despliegue:** DigitalOcean App Platform (`deploy_on_push: true` sobre la rama `main`).
- **Rutas limpias:**
  - `/` → `index.html` (Portada principal)
  - `/actividades/` → `actividades/index.html` (Mapa global interactivo + Activity Log + Reportes On-Chain)
  - `/actividades.html` → redirección estática hacia `/actividades/` (no eliminar)
  - `/modo-beta/` → `modo-beta/index.html` (Página en construcción; `noindex, nofollow`, sin enlaces activos desde la portada mientras esté en preparación)

---

## 2. Fuentes de Verdad por Dominio

| Qué quieres modificar | Archivo exacto | Notas clave |
| :--- | :--- | :--- |
| Actividades del mapa y `ACTIVITY_LOG` | `js/data-actividades.js` | **Única fuente de verdad.** Marcadores de Leaflet y chips de filtro se generan solos a partir de `actividadesData`. |
| Lógica del mapa y render de fichas | `js/actividades-app.js` | Usa Leaflet 1.9.4 + MarkerCluster 1.5.3 + tiles OSM en modo oscuro CSS. |
| Reportes de transparencia públicos | `actividades/index.html` (`#onchain-reports`) | Tarjetas estáticas con portadas en `/assets/img/reportes/`. |
| Áreas técnicas (`Zona Builder`) | `index.html` (`#programas`) + `js/filter-programs.js` | Filtrado por atributo `data-category`. |
| Eventos destacados | `index.html` (`#eventos`) | Tarjetas destacadas + CTA hacia `/actividades/`. |
| Logos de colaboraciones | `index.html` (`#colaboraciones`) + `js/partners-carousel.js` | Guardar logos en `assets/img/colaboraciones/`. |
| Contadores animados del Hero | `index.html` (`.hero-stats`) + `js/stats-counter.js` | Actualizar **tanto** el texto interno como `data-counter="..."`. |
| Header / Navbar compartido | `index.html`, `actividades/index.html`, `modo-beta/index.html` | Mantener textos y estructura del `<header id="navbar">` sincronizados entre páginas. |
| Variables globales y espaciado | `css/main.css` (`:root`) | `--section-py`, paleta `--accent-*`, tipografías y utilidades. |

---

## 3. Reglas Estrictas de Seguridad y Calidad (Invariantes)

1. **Prohibido `innerHTML` con datos:** Construir nodos dinámicos únicamente con `document.createElement`, `textContent` y `DocumentFragment`.
2. **Prohibido handlers inline en HTML/JS:** Nunca usar `onclick=`, `onerror=`, `onload=`, ni URLs `javascript:`. Usar `addEventListener`.
3. **Validación de URLs:** Todo enlace dinámico debe validarse con protocolo seguro (`https://`, `http://` o `/`).
4. **Enlaces externos (`target="_blank"`):** Deben incluir siempre `rel="noopener noreferrer"`.
5. **Dependencias CDN externas:** Todo `<script>` o `<link>` externo debe incluir **Subresource Integrity (`integrity="sha384-..."`)**, `crossorigin="anonymous"` y `referrerpolicy="no-referrer"`.
6. **Sensibilidad a mayúsculas en rutas:** Producción corre sobre Linux; los nombres de archivo en `/assets/img/...` deben coincidir exactamente en mayúsculas y extensión (`.PNG` vs `.png`, `.jpeg` vs `.jpg`).
7. **Bucles acotados:** Nunca escribir bucles `while` dependientes de medidas de layout (`scrollWidth`, `clientWidth`) sin un contador máximo de seguridad (`extraClones < N`).
8. **Rutas limpias:** Nunca enlazar a `index.html` ni `actividades.html`; usar siempre `/`, `/#seccion` y `/actividades/`.

---

## 4. Verificación Antes de Hacer Commit

Ejecutar siempre validación de sintaxis en todos los módulos JS:

```bash
node --check js/main.js
node --check js/filter-programs.js
node --check js/stats-counter.js
node --check js/partners-carousel.js
node --check js/data-actividades.js
node --check js/actividades-app.js
```
