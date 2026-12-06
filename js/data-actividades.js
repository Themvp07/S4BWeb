/**
 * data-actividades.js — v3
 * Space4Build — Repositorio de Actividades Comunitarias
 *
 * categoryKey válidos: "meetup" | "hackathon" | "conference" | "workshop" | "networking"
 *
 * Campos clave de cada actividad:
 *  - image: ruta local (ej. "/assets/img/actividades/medellin.webp") o URL directa ("https://...").
 *           Si queda vacío "", la tarjeta muestra una portada cyberpunk automática.
 *  - url:   enlace a la evidencia (post en X, Instagram, Luma, web del evento, etc.).
 *           Si tiene url, toda la tarjeta funciona como enlace clicable.
 *
 * Fórmula de coordenadas (viewBox 0 0 1000 500 / proyección equirectangular):
 *   cx = ((longitud + 180) / 360) * 1000
 *   cy = ((90 - latitud)   / 180) * 500
 */

const actividadesData = [

  /* ── MEDELLÍN, Colombia ────────────────────────────────── */
  {
    id: "medellin-bw-2026",
    title: "Medellín Blockchain Week",
    location: "Medellín, Colombia",
    locationKey: "medellin",
    flag: "🇨🇴",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2025",
    coordinates: { cx: 290, cy: 233 },
    description:
      "Semana técnica organizada por Space4Build con workshops para developers sobre protocolo JAM, Agentes de IA y TEEs (Phala), robótica Web3 (Robonomics) y Vara Network.",
    image: "/assets/img/activities/medweek.jpeg",
    url: "https://x.com/space4build/status/1912276961147195885?a=a3V0iH9weH_wXUiSM1k&s=48"
  },
  {
    id: "lima-hackathon-2024",
    title: "La Causathon",
    location: "Lima, Perú",
    locationKey: "lima",
    flag: "🇵🇪",
    category: "Hackathon",
    categoryKey: "hackathon",
    year: "2024",
    coordinates: { cx: 248, cy: 322 },
    description:
      "4 días de construcción en equipos multidisciplinarios combinando IA y Web3 para impacto social. Space4Build coordinó la mentoría técnica y evaluación de proyectos.",
    image: "/assets/img/activities/causathon.jpeg",
    url: "https://x.com/space4build/status/1805372516396827023?a=ZeUwzfFwNGxncFUwOdE&s=48"
  },

  /* ── CARACAS, Venezuela ────────────────────────────────── */
  {
    id: "caracas-summit-2025",
    title: "Encuentro Tech - BVC",
    location: "Caracas, Venezuela",
    locationKey: "caracas",
    flag: "🇻🇪",
    category: "Workshop",
    categoryKey: "workshop",
    year: "2025",
    coordinates: { cx: 314, cy: 221 },
    description:
      "Sesiones técnicas, mesas de trabajo sobre IA local y desarrollo de prototipos abiertos junto a desarrolladores y builders en Caracas.",
    image: "/assets/img/activities/bvc.jpeg",
    url: "https://x.com/space4build/status/1983565388869726383?a=cUzod59Ad916W7yDNgw&s=48"
  },
  {
    id: "caracas-meetup-2025",
    title: "Space4Build Meetup Ucab Caracas",
    location: "Caracas, Venezuela",
    locationKey: "caracas",
    flag: "🇻🇪",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2025",
    coordinates: { cx: 314, cy: 221 },
    description:
      "Encuentro de la comunidad de builders venezolanos con live coding, demos de proyectos en producción y networking técnico.",
    image: "/assets/img/activities/linkucab.jpeg",
    url: "https://x.com/space4build/status/1936899335486124385?a=4eBpdWYM3W0t35x7tSg&s=48"
  },

  /* ── LA GRAN SABANA, Venezuela ─────────────────────────── */
  {
    id: "gran-sabana-digital-2025",
    title: "Alfabetización Digital Remota",
    location: "La Gran Sabana, Venezuela",
    locationKey: "gran-sabana",
    flag: "🇻🇪",
    category: "Workshop",
    categoryKey: "workshop",
    year: "2025",
    coordinates: { cx: 330, cy: 237 },
    description:
      "Jornadas de acceso a herramientas tecnológicas abiertas en comunidades remotas e indígenas en colaboración con organizaciones locales y el PNUD.",
    image: "/assets/img/activities/ituipon.jpeg",
    url: "https://x.com/space4build/status/1935366005490123030?a=J1LZkvlzRGzqooIDS-k&s=48"
  },

  /* ── AREQUIPA, Perú ────────────────────────────────────── */
  {
    id: "arequipa-bw-2025",
    title: "Arequipa Blockchain Week",
    location: "Arequipa, Perú",
    locationKey: "arequipa",
    flag: "🇵🇪",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2025",
    coordinates: { cx: 301, cy: 295 },
    description:
      "Sesiones prácticas de arquitectura distribuida, desarrollo de software sin fronteras y contratos inteligentes junto a la comunidad técnica local.",
    image: "/assets/img/activities/areweek.jpeg",
    url: "https://x.com/space4build/status/1892019286299816126?a=_jzftOaPP8zPbpbKGJU&s=48"
  },

  /* ── MADRID, España ────────────────────────────────────── */
  {
    id: "madrid-meetup-2024",
    title: "Space4Build Meetup Madrid",
    location: "Madrid, España",
    locationKey: "madrid",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    coordinates: { cx: 464, cy: 120 },
    description:
      "Encuentro comunitario en Madrid conectando builders, desarrolladores y ecosistemas abiertos entre Europa y Latinoamérica.",
    image: "/assets/img/activities/mad.jpeg",
    url: "https://x.com/space4build/status/1848780090056052906?a=l4wyPSzszKETKH2OL48&s=48"
  },

  /* ── VALENCIA, España ──────────────────────────────────── */
  {
    id: "valencia-meetup-2024",
    title: "Space4Build Meetup Valencia",
    location: "Valencia, España",
    locationKey: "valencia",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    coordinates: { cx: 476, cy: 171 },
    description:
      "Sesión de encuentro y networking técnico en Valencia junto a la comunidad local de developers y entusiastas de tecnología abierta.",
    image: "/assets/img/activities/vlc.jpeg",
    url: "https://x.com/space4build/status/1847968994801668463?a=ypmj3tCnqF7LyRGa6eY&s=48"
  },

  /* ── BARCELONA, España ─────────────────────────────────── */
  {
    id: "barcelona-meetup-2024",
    title: "Space4Build Meetup Barcelona",
    location: "Barcelona, España",
    locationKey: "barcelona",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    coordinates: { cx: 488, cy: 156 },
    description:
      "Meetup de builders en Barcelona enfocado en compartir proyectos, experiencias técnicas y puentes de colaboración entre comunidades.",
    image: "/assets/img/activities/bcn.jpeg",
    url: "https://x.com/space4build/status/1837475880127401990?a=Gka9drIDV_-4CAF9BE0&s=48"
  },

  /* ── BANGKOK, Tailandia ────────────────────────────────── */
  {
    id: "sub0-bangkok-2024",
    title: "Sub0 & Devcon Side-Events",
    location: "Bangkok, Tailandia",
    locationKey: "bangkok",
    flag: "🇹🇭",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2024",
    coordinates: { cx: 779, cy: 212 },
    description:
      "Participación en mesas de desarrollo de protocolo, gobernanza abierta y sesiones internacionales representando a la comunidad de builders de Latam.",
    image: "/assets/img/activities/thai.jpeg",
    url: "https://x.com/space4build/status/1856484868974354715?a=zjGC_6AmnXbIrYrAILY&s=48"
  }

];
