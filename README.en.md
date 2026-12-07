# 🚀 Space4Build — Web Platform

> 🌐 **Language:** [Español](README.md) · **English**

Official web platform of **Space4Build** ([www.space4build.xyz](https://www.space4build.xyz/)), an open, independent global community of builders, developers, and tech creators focused on technological openness, international track record, and enterprise/protocol collaboration.

---

## 📁 Project Structure

```text
WebS4B/
├── index.html                  # Main landing page (Hero, Builder Zone, Events, Collaborations, Community)
├── actividades/
│   └── index.html              # Global Impact: Interactive Map (Leaflet), Activity Log & On-Chain Reports
├── actividades.html            # Automatic redirect to /actividades/ (legacy link compatibility)
├── modo-beta/
│   └── index.html              # Coming-soon page for the upcoming hackathon (Modo Beta)
├── README.md                   # Documentation (Español)
├── README.en.md                # Documentation (English)
├── CONTRIBUTING.md             # Contribution guidelines & security/code standards
├── AGENTS.md                   # Architectural context & invariants for AI coding agents
├── LICENSE                     # Open license (CC0 1.0 Universal)
├── robots.txt                  # Search engine indexing rules
├── sitemap.xml                 # Public XML sitemap for SEO
├── assets/
│   └── img/
│       ├── Cuadrado.png        # Official square logo (Open Graph preview)
│       ├── Redondo.png         # Official round logo (Favicon)
│       ├── rectangular.png     # Official horizontal logo (Navbar & Footer)
│       ├── hero-banner.jpg     # Hero banner image
│       ├── modo-beta-hackathon.jpg # Modo Beta Hackathon banner
│       ├── activities/         # 16:9 cover photos for ACTIVITY_LOG cards
│       └── reportes/           # Cover images for public ONCHAIN_TRANSPARENCY reports
├── css/
│   ├── main.css                # Global variables, reset, spacing, CRT scanlines & utilities
│   ├── components.css          # Unified Navbar, Hero, Builder Zone, Events, Carousel, Community, Footer
│   ├── impacto-mapa.css        # Styles for /actividades/, dark Leaflet map, cards & On-Chain section
│   └── hero-glow.css           # Ambient background glow spheres
└── js/
    ├── main.js                 # Navbar scroll, active scroll-spy, mobile menu, Community & Modo Beta toasts
    ├── filter-programs.js      # Interactive category filter for Builder Zone
    ├── stats-counter.js        # Animated number counters (reads data-counter attribute)
    ├── partners-carousel.js    # Infinite collaborations carousel (auto-scroll, arrows, mouse drag & touch)
    ├── data-actividades.js     # Single source of truth for activities & cities (lat/lng, image, url)
    └── actividades-app.js      # /actividades/ controller (Leaflet, clusters, auto filter chips & feed)
```

---

## 🎨 Design System & Tech Stack

- **Visual Style:** *Cyberpunk / Dark HUD*
- **Core Palette:**
  - Deep Background: `#080C14`
  - Card Surface: `#0D1420`
  - Electric Cyan: `#00E5FF`
  - Neon Magenta: `#FF1FB0` / `#FF007A`
  - Amber / Gold: `#FFD600`
  - Neon Green: `#00FF9C`
- **Typography:** **Orbitron** (headings), **Space Mono** (HUD / badges / buttons), **Inter** (body).
- **Stack:** Semantic HTML5, native CSS3, and vanilla ES6+ JavaScript (zero build step) + **Leaflet 1.9.4** and **Leaflet.markercluster 1.5.3** (via CDN with SRI) on `/actividades/`.

---

## 🗺️ Interactive Map & Activity Log (`/actividades/`)

The map in `actividades/index.html` uses **Leaflet + free OpenStreetMap tiles** styled in dark cyberpunk mode via CSS, with **automatic marker clustering** so nearby cities group cleanly and expand on zoom or click.

### Activity Categories (`categoryKey`)

| Category | `categoryKey` | Color | Usage |
| :--- | :--- | :--- | :--- |
| **Meetup** | `meetup` | `#00E5FF` (Cyan) | Community meetups, live coding, and talks. |
| **Hackathon** | `hackathon` | `#FF007A` (Magenta) | Hackathons and build marathons. |
| **Conferencia** | `conference` | `#FFD600` (Amber) | Conferences, Tech Weeks, and hybrid events. |
| **Workshop** | `workshop` | `#8B5CF6` (Purple) | Hands-on technical workshops. |
| **Networking** | `networking` | `#00FF9C` (Green) | Builder gatherings and ecosystem alliances. |

### 🛠️ How to Add a New Activity or City (1 Single Step)

No HTML edits or manual pixel coordinates are required — **map markers** and **top filter chips** are generated automatically from `js/data-actividades.js`:

1. Save an optimized cover photo (`.jpeg` or `.webp`, ~120–250 KB) inside `assets/img/activities/`.
2. Add an entry to `actividadesData` in `js/data-actividades.js`:

```javascript
{
  id: "city-event-2026",
  title: "Activity Title",
  location: "City, Country",
  locationKey: "city",           // Unique city slug (reuse for multiple events in the same city)
  cityLabel: "City",             // Short label for the filter chip
  flag: "🇨🇴",
  category: "Conferencia",
  categoryKey: "conference",     // meetup | hackathon | conference | workshop | networking
  year: "2026",
  lat: 6.2442,                   // Real latitude
  lng: -75.5812,                 // Real longitude
  description: "Short summary of the activity and Space4Build's role.",
  image: "/assets/img/activities/photo.jpeg",
  url: "https://x.com/space4build/status/..."
}
```

- When `url` is provided, **the entire card** acts as a safe external link to the public evidence.
- When `image` is empty `""` or fails to load, a cyberpunk fallback cover is rendered automatically.

---

## 📄 Public Transparency Reports (`ONCHAIN_TRANSPARENCY`)

The bottom section of `actividades/index.html` highlights public on-chain and transparency reports (Arequipa Blockchain Week, Medellín Blockchain Week, ConnETH Latam, and La Causathon), with cover images in `assets/img/reportes/`.

---

## 🤝 Collaborations Carousel & Hero Counters

- **Collaboration logos (`index.html` → `#colaboraciones`):** Place transparent PNG/SVG/WEBP logos in `assets/img/colaboraciones/` and replace `<span class="partner-placeholder">...</span>` with:
  ```html
  <img src="assets/img/colaboraciones/logo.png" alt="Partner Name" class="partner-logo-img" loading="lazy">
  ```
- **Hero counters (`index.html` → `.hero-stats`):** When updating a counter (`3`, `+50`, `+30`), update **both** the inner text and `data-counter="..."` so `js/stats-counter.js` animates to the right target.

---

## 🔍 SEO & Social Link Previews

- `index.html` and `actividades/index.html` include canonical tags, Open Graph (`og:*`), Twitter/X Cards, `theme-color`, and **JSON-LD** (`Organization`) structured data.
- Social preview image: `assets/img/Redondo.png` (`512×512`, < 300 KB for reliable WhatsApp previews).
- `robots.txt` and `sitemap.xml` are included at the root; `/modo-beta/` is set to `noindex, nofollow`.

---

## 🔒 Security

- 100% static site — no backend, forms, databases, or user secrets.
- External CDN assets are pinned with **Subresource Integrity (`integrity="sha384-..."`)**, `crossorigin="anonymous"`, and `referrerpolicy="no-referrer"`.
- Dynamic DOM nodes are built exclusively via `document.createElement` and `textContent` (no `innerHTML` with data, no inline `onclick`/`onerror` handlers).
- Dynamic URLs are protocol-validated (`https://`, `http://`, or `/`) and all `target="_blank"` links enforce `rel="noopener noreferrer"`.

---

## 💻 Running Locally

Because the project uses root-relative paths (`/css/...`, `/actividades/`), serve it over HTTP rather than `file://`:

```bash
npx serve .              # Node.js
python -m http.server    # Python
```

Or use VS Code's **Live Server** extension. Validate all JS modules before committing:

```bash
for f in js/*.js; do node --check "$f"; done
```

---

## 🚀 Deployment

- **Hosting:** DigitalOcean App Platform (`webspace4buildoficial`, static site).
- **Domains:** `https://www.space4build.xyz/` and `https://space4build.xyz/`.
- **Continuous Deployment:** Enabled on `main` (`deploy_on_push: true`). Every push to `main` deploys automatically in ~1 minute.

---

## 🤝 Contributing (Humans & AI Agents)

- Read **[CONTRIBUTING.md](CONTRIBUTING.md)** for local workflow, coding standards, and PR checklist.
- Read **[AGENTS.md](AGENTS.md)** when collaborating with AI coding agents (Antigravity, Claude Code, Cursor, Copilot, Codex).

---

## 📜 License

Open content and source code released under **[CC0 1.0 Universal](LICENSE)** (Public Domain). Architecture and technical infrastructure backed by **XPEPROJECTS**.
