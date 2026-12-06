/**
 * actividades-app.js — v5 (On-Demand Visuals)
 * Space4Build — Controlador de Actividades
 *
 * Experiencia visual:
 *  - En reposo: Solo se muestran los nodos blancos discretos, sin nombres ni satélites.
 *  - Al hacer clic en un nodo o filtro:
 *      1. Se activa el nodo seleccionado (anillo y glow cian).
 *      2. Aparece el nombre de esa ciudad.
 *      3. Se proyectan en órbita los punticos de colores según las categorías únicas registradas.
 *      4. Se filtra el activity log debajo.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ─────────────────────────────────────────
     DOM Refs
  ───────────────────────────────────────── */
  const activitiesGrid = document.getElementById('activities-container');
  const filterChips    = document.querySelectorAll('.filter-chip');
  const glowNodes      = document.querySelectorAll('.glow-node');
  const nodeLabels     = document.querySelectorAll('.node-label');
  const nodeRings      = document.querySelectorAll('.node-ring');
  const mapWrapper     = document.getElementById('map-wrapper');
  const mapSVG         = document.getElementById('map-svg');
  const zoomInBtn      = document.getElementById('map-zoom-in');
  const zoomOutBtn     = document.getElementById('map-zoom-out');
  const resetBtn       = document.getElementById('map-reset');
  const zoomLabel      = document.getElementById('map-zoom-label');
  const mapHint        = document.getElementById('map-hint');
  const typewriterEl   = document.getElementById('typewriter-title');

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

  /* ─────────────────────────────────────────
     SATÉLITES DE CATEGORÍA BAJO DEMANDA
     Renderiza los satélites de color SOLO para la ciudad seleccionada.
     Garantiza que no haya duplicados de color (usa Set de categorías únicas).
  ───────────────────────────────────────── */
  function renderCategorySatellites(selectedLocationKey) {
    if (!mapSVG || typeof actividadesData === 'undefined') return;

    // Eliminar satélites previos
    mapSVG.querySelectorAll('.cat-satellite').forEach(el => el.remove());

    if (!selectedLocationKey || selectedLocationKey === 'all') return;

    // Obtener categorías únicas presentes en la ciudad seleccionada
    const uniqueCategories = new Set();
    actividadesData.forEach(act => {
      if (act.locationKey === selectedLocationKey && CATEGORY[act.categoryKey]) {
        uniqueCategories.add(act.categoryKey);
      }
    });

    const mainNode = mapSVG.querySelector(`.glow-node[data-id="${selectedLocationKey}"]`);
    if (!mainNode || uniqueCategories.size === 0) return;

    const cx = parseFloat(mainNode.getAttribute('cx'));
    const cy = parseFloat(mainNode.getAttribute('cy'));
    const r  = parseFloat(mainNode.getAttribute('r')) || 5;

    const cats   = [...uniqueCategories];
    const count  = cats.length;
    const orbitR = r + 8.5; // Distancia de órbita alrededor del nodo
    const dotR   = 2.8;   // Tamaño del punto de color

    cats.forEach((catKey, i) => {
      const cat = CATEGORY[catKey];
      // Distribuir uniformemente en círculo empezando desde arriba (-90°)
      const angle = (360 / count * i - 90) * (Math.PI / 180);
      const sx = cx + orbitR * Math.cos(angle);
      const sy = cy + orbitR * Math.sin(angle);

      const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      dot.setAttribute('class', 'cat-satellite');
      dot.setAttribute('data-loc', selectedLocationKey);
      dot.setAttribute('data-cat', catKey);
      dot.setAttribute('cx', sx.toFixed(2));
      dot.setAttribute('cy', sy.toFixed(2));
      dot.setAttribute('r', dotR);
      dot.setAttribute('fill', cat.color);
      dot.setAttribute('stroke', '#080C14');
      dot.setAttribute('stroke-width', '0.8');
      dot.setAttribute('style', `filter: drop-shadow(0 0 4px ${cat.color}); pointer-events: none;`);
      mapSVG.appendChild(dot);
    });
  }

  /* ─────────────────────────────────────────
     2. RENDER DE TARJETAS
  ───────────────────────────────────────── */
  function renderActivities(filterKey) {
    if (!activitiesGrid || typeof actividadesData === 'undefined') return;
    filterKey = filterKey || 'all';
    const list = filterKey === 'all'
      ? actividadesData
      : actividadesData.filter(a => a.locationKey === filterKey);

    activitiesGrid.innerHTML = '';

    if (list.length === 0) {
      activitiesGrid.innerHTML = '<div class="no-results"><span>🌐</span><span>// No hay actividades para esta ubicación.</span></div>';
      return;
    }

    list.forEach((act, i) => {
      const cat     = CATEGORY[act.categoryKey] || { label: act.category, color: '#00E5FF' };
      const hasUrl  = Boolean(act.url && act.url.trim());
      const hasImg  = Boolean(act.image && act.image.trim());

      const card = document.createElement(hasUrl ? 'a' : 'article');
      card.className = hasUrl ? 'activity-card activity-card--link' : 'activity-card';
      card.style.animationDelay = `${i * 0.08}s`;
      card.setAttribute('data-location', act.locationKey);
      card.setAttribute('role', 'listitem');

      if (hasUrl) {
        card.href = act.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.setAttribute('aria-label', `${act.title} — ${act.location} (abrir evidencia)`);
      }

      const fallbackHtml = `
        <div class="activity-cover-fallback" style="--cat-color:${cat.color};">
          <span class="activity-cover-flag">${act.flag}</span>
          <span class="activity-cover-loc">${act.location}</span>
        </div>`;

      const coverHtml = hasImg
        ? `<div class="activity-cover">
             <img src="${act.image}" alt="${act.title}" class="activity-cover-img" loading="lazy" decoding="async"
               onerror="this.parentElement.innerHTML=\`<div class='activity-cover-fallback' style='--cat-color:${cat.color};'><span class='activity-cover-flag'>${act.flag}</span><span class='activity-cover-loc'>${act.location}</span></div>\`">
           </div>`
        : `<div class="activity-cover">${fallbackHtml}</div>`;

      card.innerHTML = `
        <div class="card-top">
          <span class="category-badge" style="background:${cat.color}22; color:${cat.color}; border:1px solid ${cat.color}44;">
            ${cat.label}
          </span>
          <span class="year-tag">${act.year}</span>
        </div>
        <div>
          <div class="card-location"><span>${act.flag}</span><span>${act.location}</span></div>
          <h3>${act.title}</h3>
        </div>
        <p>${act.description}</p>
        ${coverHtml}`;
      activitiesGrid.appendChild(card);
    });
  }

  /* ─────────────────────────────────────────
     3. FILTROS Y SELECCIÓN ACTIVA
  ───────────────────────────────────────── */
  function setActiveChip(chip) {
    filterChips.forEach(c => c.classList.remove('active'));
    if (chip) chip.classList.add('active');
  }

  /* Actualiza estado visual de nodos en el mapa */
  function highlightMapNode(locationKey) {
    glowNodes.forEach(n => n.classList.remove('node-highlighted'));
    nodeLabels.forEach(l => l.classList.remove('active'));
    nodeRings.forEach(r => r.classList.remove('active'));

    if (locationKey && locationKey !== 'all') {
      const targetNode = document.querySelector(`.glow-node[data-id="${locationKey}"]`);
      const targetLabel = document.querySelector(`.node-label[data-id="${locationKey}"]`);
      const targetRing = document.querySelector(`.node-ring[data-id="${locationKey}"]`);

      if (targetNode) targetNode.classList.add('node-highlighted');
      if (targetLabel) targetLabel.classList.add('active');
      if (targetRing) targetRing.classList.add('active');
    }

    // Inyectar satélites de color solo para la ciudad seleccionada
    renderCategorySatellites(locationKey);
  }

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-filter');
      setActiveChip(chip);
      renderActivities(key);
      highlightMapNode(key);
    });
  });

  /* ─────────────────────────────────────────
     4. TOOLTIP
  ───────────────────────────────────────── */
  let tooltip = null;
  if (mapWrapper) {
    tooltip = document.createElement('div');
    tooltip.className = 'map-tooltip';
    tooltip.style.opacity = '0';
    tooltip.style.pointerEvents = 'none';
    mapWrapper.appendChild(tooltip);
  }

  function showTooltip(e, act) {
    if (!tooltip || !mapWrapper) return;
    tooltip.textContent = `${act.flag} ${act.location}`;
    tooltip.style.opacity = '1';
    moveTooltip(e);
  }

  function hideTooltip() {
    if (tooltip) tooltip.style.opacity = '0';
  }

  function moveTooltip(e) {
    if (!tooltip || !mapWrapper) return;
    const r = mapWrapper.getBoundingClientRect();
    tooltip.style.left = `${e.clientX - r.left}px`;
    tooltip.style.top  = `${e.clientY - r.top}px`;
  }

  /* ─────────────────────────────────────────
     5. NODOS — click + touch + hover
  ───────────────────────────────────────── */
  function handleNodeSelection(node) {
    const key = node.getAttribute('data-id');
    const chip = document.querySelector(`.filter-chip[data-filter="${key}"]`);
    setActiveChip(chip);
    if (chip) chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    renderActivities(key);
    highlightMapNode(key);
    // Nota: NO desplazamos la pantalla hacia abajo para que el usuario mantenga el foco en el mapa
  }

  glowNodes.forEach(node => {
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      if (wasDragging) return;
      handleNodeSelection(node);
    });

    node.addEventListener('touchend', (e) => {
      // Si fue un toque rápido sin arrastrar el mapa
      if (!wasDragging) {
        e.stopPropagation();
        handleNodeSelection(node);
      }
    });

    node.addEventListener('mouseenter', (e) => {
      const act = (typeof actividadesData !== 'undefined')
        ? actividadesData.find(a => a.locationKey === node.getAttribute('data-id'))
        : null;
      if (act) showTooltip(e, act);
    });
    node.addEventListener('mousemove', moveTooltip);
    node.addEventListener('mouseleave', hideTooltip);
  });

  /* ─────────────────────────────────────────
     6. PAN & ZOOM — motor SVG viewBox
  ───────────────────────────────────────── */
  if (!mapSVG) {
    renderActivities('all');
    return;
  }

  const VBW = 1000, VBH = 500;
  const MIN_ZOOM = 1, MAX_ZOOM = 10;
  let vb = { x: 0, y: 0, w: VBW, h: VBH };

  let isDragging = false;
  let wasDragging = false;
  let dragStart  = { clientX: 0, clientY: 0, vbX: 0, vbY: 0 };
  let pinchState = null;

  function zoom() { return VBW / vb.w; }

  function clamp(v, lo, hi) { return Math.min(Math.max(v, lo), hi); }

  function clampVB() {
    vb.w = clamp(vb.w, VBW / MAX_ZOOM, VBW / MIN_ZOOM);
    vb.h = VBH * (vb.w / VBW);
    vb.x = clamp(vb.x, 0, VBW - vb.w);
    vb.y = clamp(vb.y, 0, VBH - vb.h);
  }

  function applyVB() {
    mapSVG.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    const z = zoom();
    if (zoomLabel) zoomLabel.textContent = `${z.toFixed(1)}x`;

    if (z > 1.05) {
      mapSVG.style.cursor = isDragging ? 'grabbing' : 'grab';
      mapSVG.style.touchAction = 'none';
      if (mapHint) mapHint.textContent = '// DRAG TO PAN · SCROLL TO ZOOM · CLICK NODE TO FILTER';
    } else {
      mapSVG.style.cursor = 'crosshair';
      mapSVG.style.touchAction = 'pan-y';
      if (mapHint) mapHint.textContent = '// CLICK NODE TO FILTER · SCROLL TO ZOOM';
    }
  }

  function clientToSVG(cx, cy) {
    const r = mapSVG.getBoundingClientRect();
    return {
      x: vb.x + (cx - r.left) * (vb.w / r.width),
      y: vb.y + (cy - r.top)  * (vb.h / r.height)
    };
  }

  function zoomAt(factor, svgX, svgY) {
    vb.x = svgX - (svgX - vb.x) * factor;
    vb.y = svgY - (svgY - vb.y) * factor;
    vb.w *= factor;
    vb.h *= factor;
    clampVB();
    applyVB();
  }

  /* Wheel */
  mapSVG.addEventListener('wheel', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const factor = e.deltaY > 0 ? 1.18 : 1 / 1.18;
    const pt = clientToSVG(e.clientX, e.clientY);
    zoomAt(factor, pt.x, pt.y);
  }, { passive: false });

  /* Mouse Drag */
  mapSVG.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging  = true;
    wasDragging = false;
    dragStart   = { clientX: e.clientX, clientY: e.clientY, vbX: vb.x, vbY: vb.y };
    mapSVG.style.cursor = 'grabbing';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.clientX;
    const dy = e.clientY - dragStart.clientY;
    if (!wasDragging && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
    wasDragging = true;

    const r = mapSVG.getBoundingClientRect();
    vb.x = dragStart.vbX - dx * (vb.w / r.width);
    vb.y = dragStart.vbY - dy * (vb.h / r.height);
    clampVB();
    applyVB();
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    setTimeout(() => { wasDragging = false; }, 50);
    applyVB();
  });

  /* Touch Events */
  function touchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  mapSVG.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging  = true;
      wasDragging = false;
      dragStart   = { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY, vbX: vb.x, vbY: vb.y };
      if (zoom() > 1.05) e.preventDefault();
    } else if (e.touches.length === 2) {
      isDragging = false;
      pinchState = {
        dist: touchDist(e.touches),
        vb:   { ...vb },
        midX: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        midY: (e.touches[0].clientY + e.touches[1].clientY) / 2
      };
      e.preventDefault();
    }
  }, { passive: false });

  mapSVG.addEventListener('touchmove', (e) => {
    if (e.touches.length === 1 && isDragging && zoom() > 1.05) {
      wasDragging = true;
      const dx = e.touches[0].clientX - dragStart.clientX;
      const dy = e.touches[0].clientY - dragStart.clientY;
      const r  = mapSVG.getBoundingClientRect();
      vb.x = dragStart.vbX - dx * (vb.w / r.width);
      vb.y = dragStart.vbY - dy * (vb.h / r.height);
      clampVB();
      applyVB();
      e.preventDefault();
    } else if (e.touches.length === 2 && pinchState) {
      const dist   = touchDist(e.touches);
      const factor = pinchState.dist / dist;
      vb = { ...pinchState.vb };
      const pt = clientToSVG(pinchState.midX, pinchState.midY);
      zoomAt(factor, pt.x, pt.y);
      e.preventDefault();
    }
  }, { passive: false });

  mapSVG.addEventListener('touchend', () => {
    isDragging = false;
    pinchState = null;
    setTimeout(() => { wasDragging = false; }, 50);
  });

  /* Botones HUD */
  if (zoomInBtn)  zoomInBtn.addEventListener('click',  () => zoomAt(1 / 1.75, vb.x + vb.w / 2, vb.y + vb.h / 2));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => zoomAt(1.75,     vb.x + vb.w / 2, vb.y + vb.h / 2));
  if (resetBtn)   resetBtn.addEventListener('click',  () => {
    vb = { x: 0, y: 0, w: VBW, h: VBH };
    applyVB();
    // Restablecer selección a "Todos"
    const allChip = document.querySelector('.filter-chip[data-filter="all"]');
    setActiveChip(allChip);
    renderActivities('all');
    highlightMapNode('all');
  });

  /* ── Init ── */
  applyVB();
  highlightMapNode('all'); // Inicializa en limpio sin satélites ni etiquetas
  renderActivities('all');

});
