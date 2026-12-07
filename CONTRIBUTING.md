# Guía de Contribución — Space4Build Web

¡Gracias por tu interés en contribuir a la plataforma web abierta de **Space4Build**! Este repositorio está diseñado sin frameworks pesados ni pasos de compilación para que cualquier developer (o agente de IA) pueda colaborar en minutos.

---

## 🚀 Cómo probar en local

Al ser un sitio estático con rutas desde raíz (`/css/...`, `/js/...`, `/actividades/`), ábrelo con cualquier servidor HTTP local (no haciendo doble clic como `file://`):

- **VS Code:** extensión *Live Server* → *Go Live*.
- **Node.js:** `npx serve .`
- **Python:** `python -m http.server 8080`

---

## 🌍 Cómo agregar una actividad al Mapa Global

1. Optimiza la foto de portada (formato `.jpeg` o `.webp`, proporción horizontal ~16:9, idealmente `< 250 KB`) y guárdala en `assets/img/activities/`.
2. Abre `js/data-actividades.js` y agrega un nuevo objeto en `actividadesData` con coordenadas reales (`lat`, `lng`) y enlace público verificable (`url`).
3. **No necesitas tocar el HTML:** el marcador del mapa y el botón de filtro por ciudad se crean automáticamente.

---

## 🔒 Estándares de Código y Seguridad

Para mantener el código limpio, mantenible y seguro:

- **Cero código espagueti:** respeta la separación de responsabilidades (`css/main.css` para variables/base, `css/components.css` para componentes compartidos, `css/impacto-mapa.css` para `/actividades/`, y un archivo en `js/` por funcionalidad).
- **Seguridad DOM:** usa `document.createElement` y `textContent` en lugar de `innerHTML`, y nunca agregues atributos `onclick` / `onerror` inline.
- **Enlaces externos:** todo `<a target="_blank">` debe llevar `rel="noopener noreferrer"`.
- **Recursos CDN:** si se actualiza una librería externa, actualiza su hash `integrity="sha384-..."` (SRI).
- **Mayúsculas exactas:** verifica que la ruta de cada imagen coincida exactamente con el nombre real del archivo en disco (Linux distingue mayúsculas/minúsculas).
- **Navbar consistente:** si cambias un enlace del `<header id="navbar">`, actualízalo en `index.html`, `actividades/index.html` y `modo-beta/index.html`.

---

## ✅ Checklist antes de abrir un Pull Request

- [ ] Todos los archivos JS pasan `node --check js/<archivo>.js` sin errores.
- [ ] Probado en vista desktop y móvil (360px–430px) sin desbordes ni errores en consola.
- [ ] Las imágenes agregadas existen en `assets/img/` con el mismo nombre exacto y peso razonable.
- [ ] Mensajes de commit claros siguiendo Conventional Commits (`feat:`, `fix:`, `refactor:`, `docs:`, `style:`).
