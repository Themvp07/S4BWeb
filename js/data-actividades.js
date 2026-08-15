/**
 * data-actividades.js — v2
 * Space4Build — Repositorio de Actividades Comunitarias
 *
 * categoryKey válidos: "meetup" | "hackathon" | "conference" | "workshop" | "networking"
 *
 * Para añadir una ciudad nueva:
 *  1. Agrega el objeto aquí con locationKey único y coordinates { cx, cy }
 *  2. Añade el nodo SVG en actividades.html (plantilla en los comentarios del SVG)
 *  3. Añade el chip de filtro en el .filter-bar-scroll del HTML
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
    year: "2026",
    coordinates: { cx: 290, cy: 233 },
    description:
      "Circuito de 15 actividades con workshops prácticos sobre protocolos descentralizados, SDKs para desarrolladores y contratos inteligentes. Space4Build lideró sesiones de integración de herramientas on-chain para equipos de desarrollo Latam.",
    metrics: "194 TXs On-Chain | 12 Smart Contracts Deployed | 76 Tickets Emitidos",
    tags: ["Polkadot", "Chainlink", "Arbitrum", "Starknet", "Phala", "Avalanche"],
    links: { repo: "", txExplorer: "https://blockscout.com" }
  },
  {
    id: "medellin-hackathon-2026",
    title: "Hackathon Open Tech Medellín",
    location: "Medellín, Colombia",
    locationKey: "medellin",
    flag: "🇨🇴",
    category: "Hackathon",
    categoryKey: "hackathon",
    year: "2026",
    coordinates: { cx: 290, cy: 233 },
    description:
      "48 horas de construcción en equipos multidisciplinarios. Retos de IA + Web3 para impacto social. Space4Build coordinó la mentoría técnica y la infraestructura de evaluación de proyectos.",
    metrics: "18 Equipos | 48 Horas | 6 Proyectos Finalistas",
    tags: ["IA", "Web3", "Open Source", "Solidity", "Python"],
    links: { repo: "" }
  },

  /* ── CARACAS, Venezuela ────────────────────────────────── */
  {
    id: "caracas-summit-2025",
    title: "Encuentro de Innovación y Tecnología Caracas",
    location: "Caracas, Venezuela",
    locationKey: "caracas",
    flag: "🇻🇪",
    category: "Workshop",
    categoryKey: "workshop",
    year: "2025",
    coordinates: { cx: 314, cy: 221 },
    description:
      "Sesiones de formación técnica, mesas de trabajo sobre IA local y desarrollo de prototipos abiertos. Talleres sobre modelos locales de IA y herramientas open source para más de 150 desarrolladores venezolanos.",
    metrics: "+150 Asistentes | 5 Workshops Técnicos | 3 Prototipos Presentados",
    tags: ["Open Source", "Ollama", "Python", "Web3", "IA Local"],
    links: { repo: "" }
  },
  {
    id: "caracas-meetup-2025",
    title: "Space4Build Meetup Caracas",
    location: "Caracas, Venezuela",
    locationKey: "caracas",
    flag: "🇻🇪",
    category: "Meetup",
    categoryKey: "meetup",
    year: "2025",
    coordinates: { cx: 314, cy: 221 },
    description:
      "Encuentro mensual de la comunidad de builders venezolanos. Live coding, demos de proyectos en producción y espacio de networking técnico. Foco en herramientas open source y desarrollo sin fronteras.",
    metrics: "+60 Asistentes | 4 Demo Sessions | Networking Activo",
    tags: ["Comunidad", "Live Coding", "Open Source", "Networking"],
    links: { repo: "" }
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
      "Formación en herramientas tecnológicas abiertas en comunidades remotas e indígenas. Proyecto de largo plazo en colaboración con organizaciones locales y el PNUD para llevar el conocimiento técnico a zonas sin acceso convencional.",
    metrics: "+200 Personas Formadas | 4 Comunidades Alcanzadas | Conectividad Básica Habilitada",
    tags: ["CodeanDOT", "Inclusión Digital", "Hardware", "PNUD", "Comunidades Indígenas"],
    links: { repo: "" }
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
      "Talleres educativos de arquitectura distribuida y desarrollo de software sin fronteras. Space4Build facilitó sesiones prácticas para desarrolladores locales interesados en Web3 y desarrollo de contratos inteligentes.",
    metrics: "+80 Desarrolladores | 3 Talleres | 2 Proyectos Incubados",
    tags: ["Web3", "Smart Contracts", "Education", "Open Source", "Solidity"],
    links: { repo: "" }
  },
  {
    id: "arequipa-networking-2025",
    title: "Builders Networking Arequipa",
    location: "Arequipa, Perú",
    locationKey: "arequipa",
    flag: "🇵🇪",
    category: "Networking",
    categoryKey: "networking",
    year: "2025",
    coordinates: { cx: 301, cy: 295 },
    description:
      "Sesión de networking técnico post-evento para conectar a builders locales con la red global de Space4Build. Presentación de oportunidades de colaboración, bounties abiertos y próximos hackathons.",
    metrics: "+40 Builders Conectados | 3 Colaboraciones Iniciadas | Bounties Compartidos",
    tags: ["Networking", "Builders", "Colaboración", "DAO"],
    links: { repo: "" }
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
      "Participación en mesas de desarrollo de protocolo, gobernanza abierta y sesiones con la comunidad global de builders. Space4Build representó a la comunidad latinoamericana en paneles sobre descentralización y ecosistemas de Layer 2.",
    metrics: "Representación Latam | 5 Sesiones de Gobernanza | Networking Global",
    tags: ["Polkadot", "Governance", "Global Hub", "Layer 2", "DAO"],
    links: { repo: "" }
  },
  {
    id: "bangkok-networking-2024",
    title: "Latam Builders Dinner @ Devcon",
    location: "Bangkok, Tailandia",
    locationKey: "bangkok",
    flag: "🇹🇭",
    category: "Networking",
    categoryKey: "networking",
    year: "2024",
    coordinates: { cx: 779, cy: 212 },
    description:
      "Encuentro informal de builders latinoamericanos en el contexto de Devcon 7. Espacio para conectar proyectos, alianzas y explorar posibilidades de colaboración cross-chain entre ecosistemas de Latam y Asia.",
    metrics: "+30 Builders Latam | 8 Proyectos Representados | 2 Alianzas Formadas",
    tags: ["Networking", "Latam", "Devcon", "Cross-chain", "Alianzas"],
    links: { repo: "" }
  }

];
