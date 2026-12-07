/**
 * js/actividades-app.js — Controlador de /actividades/ (Impacto Global)
 *
 * Responsabilidades:
 *  1. Efecto typewriter en el encabezado principal.
 *  2. Agrupación automática de ciudades únicas a partir de `actividadesData`.
 *  3. Generación segura de tarjetas en `ACTIVITY_LOG` usando APIs nativas del DOM.
 *  4. Generación automática de chips de filtro por ciudad.
 *  5. Mapa interactivo Leaflet + OpenStreetMap (modo oscuro) con clustering neón.
 *
 * Seguridad:
 *  - No utiliza asignaciones directas de HTML con datos externos; construye nodos DOM con `textContent`.
 *  - Valida protocolos de enlaces (`https://`, `http://` o `/`) antes de crear etiquetas `<a>`.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     DOM Refs
  ───────────────────────────────────────── */
  const activitiesGrid   = document.getElementById('activities-container');
  const filtersContainer = document.getElementById('location-filters');
  const mapEl            = document.getElementById('leaflet-map');
  const resetGlobalBtn   = document.getElementById('map-reset-global');
  const typewriterEl     = document.getElementById('typewriter-title');

  /* ─────────────────────────────────────────
     1. TYPEWRITER
  ───────────────────────────────────────── */
  if (typewriterEl) {
    const lines = typewriterEl.getAttribute('data-lines').split('|');
    let lineIdx = 0, charIdx = 0, isDeleting = false, isPaused = false;
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    typewriterEl.parentNode.insertBefore(cursor, typewriterEl.nextSibling);

    function tick() {
      const line = lines[lineIdx];
      if (isPaused) { isPaused = false; isDeleting = true; setTimeout(tick, 1800); return; }
      if (!isDeleting) {
        typewriterEl.textContent = line.slice(0, ++charIdx);
        if (charIdx === line.length) { isPaused = true; setTimeout(tick, 1800); return; }
        setTimeout(tick, 60);
      } else {
        typewriterEl.textContent = line.slice(0, --charIdx);
        if (charIdx === 0) { isDeleting = false; lineIdx = (lineIdx + 1) % lines.length; setTimeout(tick, 400); return; }
        setTimeout(tick, 30);
      }
    }
    setTimeout(tick, 800);
  }

  /* ─────────────────────────────────────────
     CATEGORÍAS — paleta de 5 colores
  ───────────────────────────────────────── */
  const CATEGORY = {
    meetup:      { label: 'Meetup',       color: '#00E5FF' },
    hackathon:   { label: 'Hackathon',    color: '#FF007A' },
    conference:  { label: 'Conferencia',  color: '#FFD600' },
    workshop:    { label: 'Workshop',     color: '#8B5CF6' },
    networking:  { label: 'Networking',   color: '#00FF9C' }
  };

  const data = (typeof actividadesData !== 'undefined') ? actividadesData : [];

  /* ─────────────────────────────────────────
     AGRUPAR CIUDADES ÚNICAS DESDE data-actividades.js
  ───────────────────────────────────────── */
  const citiesMap = new Map();
  data.forEach(act => {
    if (!citiesMap.has(act.locationKey)) {
      citiesMap.set(act.locationKey, {
        key: act.locationKey,
        label: act.cityLabel || act.location.split(',')[0].trim(),
        location: act.location,
        flag: act.flag || '📍',
        lat: act.lat,
        lng: act.lng,
        count: 0
      });
    }
    citiesMap.get(act.locationKey).count++;
  });

  const cities = Array.from(citiesMap.values());

  /* ─────────────────────────────────────────
     2. RENDER DE TARJETAS (ACTIVITY_LOG)
  ───────────────────────────────────────── */
  function isSafeUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    const trimmed = rawUrl.trim();
    return /^(https?:\/\/|\/)/i.test(trimmed);
  }

  function createFallbackCover(act, color) {
    const fallback = document.createElement('div');
    fallback.className = 'activity-cover-fallback';
    fallback.style.setProperty('--cat-color', color);

    const flagEl = document.createElement('span');
    flagEl.className = 'activity-cover-flag';
    flagEl.textContent = act.flag || '🌐';

    const locEl = document.createElement('span');
    locEl.className = 'activity-cover-loc';
    locEl.textContent = act.location || '';

    fallback.append(flagEl, locEl);
    return fallback;
  }

  function renderActivities(filterKey) {
    if (!activitiesGrid) return;
    filterKey = filterKey || 'all';

    const list = filterKey === 'all'
      ? data
      : data.filter(a => a.locationKey === filterKey);

    activitiesGrid.replaceChildren();

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'no-results';
      const icon = document.createElement('span');
      icon.textContent = '🌐';
      const msg = document.createElement('span');
      msg.textContent = '// No hay actividades para esta ubicación.';
      empty.append(icon, msg);
      activitiesGrid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();

    list.forEach((act, i) => {
      const cat    = CATEGORY[act.categoryKey] || { label: act.category, color: '#00E5FF' };
      const hasUrl = isSafeUrl(act.url);
      const hasImg = Boolean(act.image && act.image.trim());

      const card = document.createElement(hasUrl ? 'a' : 'article');
      card.className = hasUrl ? 'activity-card activity-card--link' : 'activity-card';
      card.style.animationDelay = `${i * 0.06}s`;
      card.setAttribute('data-location', act.locationKey);
      card.setAttribute('role', 'listitem');

      if (hasUrl) {
        card.href = act.url.trim();
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.setAttribute('aria-label', `${act.title} — ${act.location} (abrir evidencia)`);
      }

      // Header de tarjeta (categoría + año)
      const cardTop = document.createElement('div');
      cardTop.className = 'card-top';

      const badge = document.createElement('span');
      badge.className = 'category-badge';
      badge.style.background = `${cat.color}22`;
      badge.style.color = cat.color;
      badge.style.border = `1px solid ${cat.color}44`;
      badge.textContent = cat.label;

      const yearTag = document.createElement('span');
      yearTag.className = 'year-tag';
      yearTag.textContent = act.year || '';

      cardTop.append(badge, yearTag);

      // Ubicación + título
      const headerBlock = document.createElement('div');
      const locRow = document.createElement('div');
      locRow.className = 'card-location';
      const flagSpan = document.createElement('span');
      flagSpan.textContent = act.flag || '';
      const locSpan = document.createElement('span');
      locSpan.textContent = act.location || '';
      locRow.append(flagSpan, locSpan);

      const titleEl = document.createElement('h3');
      titleEl.textContent = act.title || '';
      headerBlock.append(locRow, titleEl);

      // Descripción
      const descEl = document.createElement('p');
      descEl.textContent = act.description || '';

      // Portada 16:9 con fallback limpio sin onerror inline
      const cover = document.createElement('div');
      cover.className = 'activity-cover';

      if (hasImg) {
        const img = document.createElement('img');
        img.src = act.image.trim();
        img.alt = act.title || act.location || 'Actividad Space4Build';
        img.className = 'activity-cover-img';
        img.loading = 'lazy';
        img.decoding = 'async';
        img.addEventListener('error', () => {
          cover.replaceChildren(createFallbackCover(act, cat.color));
        }, { once: true });
        cover.appendChild(img);
      } else {
        cover.appendChild(createFallbackCover(act, cat.color));
      }

      card.append(cardTop, headerBlock, descEl, cover);
      fragment.appendChild(card);
    });

    activitiesGrid.appendChild(fragment);
  }

  /* ─────────────────────────────────────────
     3. CHIPS DE FILTRO AUTOMÁTICOS
  ───────────────────────────────────────── */
  if (filtersContainer) {
    cities.forEach(city => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-chip';
      btn.setAttribute('data-filter', city.key);
      btn.textContent = `${city.flag} ${city.label}`;
      filtersContainer.appendChild(btn);
    });
  }

  const getFilterChips = () => document.querySelectorAll('.filter-chip');

  function setActiveChip(key) {
    getFilterChips().forEach(c => {
      const isMatch = c.getAttribute('data-filter') === key;
      c.classList.toggle('active', isMatch);
      if (isMatch) {
        c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });
  }

  /* ─────────────────────────────────────────
     4. MAPA INTERACTIVO LEAFLET (DARK CYBERPUNK)
  ───────────────────────────────────────── */
  let map = null;
  const markersByKey = new Map();
  let allBounds = null;

  function escapeAttr(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function createNeonIcon(city, isActive) {
    const count = Number(city.count) || 0;
    const badge = count > 1 ? `<span class="s4b-marker-count">${count}</span>` : '';
    const safeLabel = escapeAttr(city.location);
    return L.divIcon({
      className: 's4b-marker-wrapper',
      html: `<div class="s4b-marker${isActive ? ' is-active' : ''}" aria-label="${safeLabel}">
               <span class="s4b-marker-pulse"></span>
               <span class="s4b-marker-dot"></span>
               ${badge}
             </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14]
    });
  }

  function createCityTooltipEl(city) {
    const wrap = document.createElement('span');

    const flagEl = document.createElement('span');
    flagEl.className = 's4b-tt-flag';
    flagEl.textContent = `${city.flag} `;

    const nameEl = document.createElement('strong');
    nameEl.textContent = city.location;

    const metaEl = document.createElement('span');
    metaEl.className = 's4b-tt-meta';
    const plural = city.count === 1 ? 'actividad' : 'actividades';
    metaEl.textContent = ` · ${city.count} ${plural}`;

    wrap.append(flagEl, nameEl, metaEl);
    return wrap;
  }

  function updateMarkerStates(selectedKey) {
    cities.forEach(city => {
      const marker = markersByKey.get(city.key);
      if (marker) {
        marker.setIcon(createNeonIcon(city, city.key === selectedKey));
      }
    });
  }

  function selectLocation(key, shouldMoveMap = true) {
    setActiveChip(key);
    renderActivities(key);
    updateMarkerStates(key);

    if (!map || !shouldMoveMap) return;

    if (key === 'all') {
      if (allBounds && allBounds.isValid()) {
        map.fitBounds(allBounds, { padding: [45, 45], maxZoom: 3, animate: true });
      }
      return;
    }

    const city = citiesMap.get(key);
    if (city && typeof city.lat === 'number' && typeof city.lng === 'number') {
      map.flyTo([city.lat, city.lng], 6, { duration: 0.9 });
    }
  }

  if (mapEl && typeof L !== 'undefined') {
    map = L.map('leaflet-map', {
      center: [16, -20],
      zoom: 2,
      minZoom: 2,
      maxZoom: 12,
      scrollWheelZoom: false,
      worldCopyJump: true,
      zoomControl: true,
      attributionControl: true
    });

    // Tiles gratuitos de OpenStreetMap (sin API key) estilizados en modo oscuro cyberpunk vía CSS
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(map);

    if (map.attributionControl) {
      map.attributionControl.setPrefix('Leaflet');
    }

    // Clustering para ciudades cercanas (ej. Madrid / Valencia / Barcelona)
    const clusterGroup = (typeof L.markerClusterGroup === 'function')
      ? L.markerClusterGroup({
          maxClusterRadius: 34,
          spiderfyOnMaxZoom: true,
          showCoverageOnHover: false,
          zoomToBoundsOnClick: true,
          iconCreateFunction: (cluster) => {
            const count = cluster.getChildCount();
            return L.divIcon({
              html: `<div class="s4b-cluster"><span>${count}</span></div>`,
              className: 's4b-cluster-wrapper',
              iconSize: [36, 36],
              iconAnchor: [18, 18]
            });
          }
        })
      : L.layerGroup();

    const latLngs = [];

    cities.forEach(city => {
      if (typeof city.lat !== 'number' || typeof city.lng !== 'number') return;
      latLngs.push([city.lat, city.lng]);

      const marker = L.marker([city.lat, city.lng], {
        icon: createNeonIcon(city, false),
        title: city.location
      });

      marker.bindTooltip(createCityTooltipEl(city), {
        direction: 'top',
        offset: [0, -14],
        className: 's4b-leaflet-tooltip'
      });

      marker.on('click', () => {
        selectLocation(city.key, true);
      });

      clusterGroup.addLayer(marker);
      markersByKey.set(city.key, marker);
    });

    map.addLayer(clusterGroup);

    if (latLngs.length > 0) {
      allBounds = L.latLngBounds(latLngs);
      map.fitBounds(allBounds, { padding: [45, 45], maxZoom: 3 });
    }
  }

  /* ─────────────────────────────────────────
     5. EVENTOS DE CHIPS Y BOTÓN RESET
  ───────────────────────────────────────── */
  if (filtersContainer) {
    filtersContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      const key = chip.getAttribute('data-filter');
      selectLocation(key, true);
    });
  }

  if (resetGlobalBtn) {
    resetGlobalBtn.addEventListener('click', () => {
      selectLocation('all', true);
    });
  }

  /* ─────────────────────────────────────────
     6. RENDER INICIAL
  ───────────────────────────────────────── */
  renderActivities('all');

});
