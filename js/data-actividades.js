/**
 * data-actividades.js — v4 (Leaflet Lat/Lng)
 * Space4Build — Repositorio de Actividades Comunitarias
 *
 * categoryKey válidos: "meetup" | "hackathon" | "conference" | "workshop" | "networking"
 *
 * Para añadir una ciudad nueva:
 *   Solo agrega un objeto aquí con su locationKey único y sus coordenadas reales { lat, lng }.
 *   El mapa (Leaflet) y los botones de filtro se generan automáticamente.
 */

const actividadesData = [

  /* ── MEDELLÍN, Colombia ────────────────────────────────── */
  {
    id: "medellin-bw-2026",
    title: "Medellín Blockchain Week",
    location: "Medellín, Colombia",
    locationKey: "medellin",
    cityLabel: "Medellín",
    flag: "🇨🇴",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2025",
    lat: 6.2442,
    lng: -75.5812,
    description:
      "Semana técnica organizada por Space4Build con workshops para developers sobre protocolo JAM, Agentes de IA y TEEs (Phala), robótica Web3 (Robonomics) y Vara Network.",
    image: "/assets/img/activities/medweek.jpeg",
    url: "https://x.com/space4build/status/1912276961147195885?a=a3V0iH9weH_wXUiSM1k&s=48"
  },

  /* ── LIMA, Perú ────────────────────────────────────────── */
  {
    id: "lima-hackathon-2024",
    title: "La Causathon",
    location: "Lima, Perú",
    locationKey: "lima",
    cityLabel: "Lima",
    flag: "🇵🇪",
    category: "Hackathon",
    categoryKey: "hackathon",
    year: "2024",
    lat: -12.0464,
    lng: -77.0428,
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
    cityLabel: "Caracas",
    flag: "🇻🇪",
    category: "Workshop",
    categoryKey: "workshop",
    year: "2025",
    lat: 10.4806,
    lng: -66.9036,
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
    cityLabel: "Caracas",
    flag: "🇻🇪",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2025",
    lat: 10.4806,
    lng: -66.9036,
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
    cityLabel: "Gran Sabana",
    flag: "🇻🇪",
    category: "Workshop",
    categoryKey: "workshop",
    year: "2025",
    lat: 5.0167,
    lng: -61.0833,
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
    cityLabel: "Arequipa",
    flag: "🇵🇪",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2025",
    lat: -16.4090,
    lng: -71.5375,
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
    cityLabel: "Madrid",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    lat: 40.4168,
    lng: -3.7038,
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
    cityLabel: "Valencia",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    lat: 39.4699,
    lng: -0.3763,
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
    cityLabel: "Barcelona",
    flag: "🇪🇸",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2024",
    lat: 41.3874,
    lng: 2.1686,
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
    cityLabel: "Bangkok",
    flag: "🇹🇭",
    category: "Conferencia",
    categoryKey: "conference",
    year: "2024",
    lat: 13.7563,
    lng: 100.5018,
    description:
      "Participación en mesas de desarrollo de protocolo, gobernanza abierta y sesiones internacionales representando a la comunidad de builders de Latam.",
    image: "/assets/img/activities/thai.jpeg",
    url: "https://x.com/space4build/status/1856484868974354715?a=zjGC_6AmnXbIrYrAILY&s=48"
  }

];
