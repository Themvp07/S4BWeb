/**
 * js/partners-carousel.js — Carrusel horizontal infinito de Colaboraciones (index.html)
 *
 * Soporta auto-scroll continuo (respetando `prefers-reduced-motion`), pausa en hover,
 * botones laterales (◀ / ▶), arrastre con mouse en PC y swipe táctil nativo en móviles.
 * Incluye tope estricto de clonación para evitar bucles infinitos antes del primer layout.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const viewport = document.getElementById('partners-viewport');
  const track = document.getElementById('partners-track');
  const prevBtn = document.getElementById('partners-prev');
  const nextBtn = document.getElementById('partners-next');

  if (!viewport || !track) return;

  const originalItems = Array.from(track.children);
  if (originalItems.length === 0) return;

  // Clonar el set original para lograr loop infinito sin saltos
  const cloneSet = () => {
    originalItems.forEach(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.querySelectorAll('a, button').forEach(el => el.setAttribute('tabindex', '-1'));
      track.appendChild(clone);
    });
  };

  cloneSet();
  // Si el contenido ya tiene ancho calculado y es más angosto que 2x el viewport, clonar como máximo 2 sets extra
  let extraClones = 0;
  while (
    track.scrollWidth > 0 &&
    viewport.clientWidth > 0 &&
    track.scrollWidth < viewport.clientWidth * 2.5 &&
    extraClones < 2
  ) {
    cloneSet();
    extraClones++;
  }

  let singleSetWidth = 0;
  const measureSetWidth = () => {
    const firstOrig = track.children[0];
    const firstClone = track.children[originalItems.length];
    if (firstOrig && firstClone) {
      singleSetWidth = firstClone.offsetLeft - firstOrig.offsetLeft;
    }
  };

  measureSetWidth();
  window.addEventListener('load', measureSetWidth);
  window.addEventListener('resize', measureSetWidth);

  const normalizeScroll = () => {
    if (!singleSetWidth) return;
    if (viewport.scrollLeft >= singleSetWidth) {
      viewport.scrollLeft -= singleSetWidth;
    } else if (viewport.scrollLeft <= 0) {
      viewport.scrollLeft += singleSetWidth;
    }
  };

  // Arrancar en el inicio del segundo bloque virtual si se mueve hacia atrás
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED_PX_PER_FRAME = 0.55;

  let isHovering = false;
  let isDragging = false;
  let isTouching = false;
  let resumeTimer = null;
  let startX = 0;
  let startScrollLeft = 0;
  let movedDistance = 0;

  const pauseTemporarily = (ms = 1800) => {
    clearTimeout(resumeTimer);
    isTouching = true;
    resumeTimer = setTimeout(() => {
      isTouching = false;
    }, ms);
  };

  // Auto-scroll suave con requestAnimationFrame
  let floatScroll = viewport.scrollLeft;
  const tick = () => {
    if (!prefersReducedMotion && !isHovering && !isDragging && !isTouching && singleSetWidth > 0) {
      floatScroll += SPEED_PX_PER_FRAME;
      if (floatScroll >= singleSetWidth) {
        floatScroll -= singleSetWidth;
      }
      viewport.scrollLeft = floatScroll;
    } else {
      floatScroll = viewport.scrollLeft;
    }
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);

  // Hover pause (desktop)
  viewport.addEventListener('mouseenter', () => { isHovering = true; });
  viewport.addEventListener('mouseleave', () => {
    isHovering = false;
    isDragging = false;
    viewport.classList.remove('is-dragging');
  });

  // Arrastrar con mouse (desktop)
  viewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    movedDistance = 0;
    startX = e.pageX;
    startScrollLeft = viewport.scrollLeft;
    viewport.classList.add('is-dragging');
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const dx = e.pageX - startX;
    movedDistance = Math.abs(dx);
    viewport.scrollLeft = startScrollLeft - dx;
    normalizeScroll();
    floatScroll = viewport.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    viewport.classList.remove('is-dragging');
  });

  // Evitar abrir enlaces accidentalmente al arrastrar
  track.addEventListener('click', (e) => {
    if (movedDistance > 6) {
      e.preventDefault();
    }
  });

  // Touch swipe nativo (smartphones / tablets)
  viewport.addEventListener('touchstart', () => {
    clearTimeout(resumeTimer);
    isTouching = true;
  }, { passive: true });

  viewport.addEventListener('touchend', () => {
    pauseTemporarily(1800);
  }, { passive: true });

  viewport.addEventListener('scroll', () => {
    if (isTouching || isDragging) {
      normalizeScroll();
      floatScroll = viewport.scrollLeft;
    }
  }, { passive: true });

  // Botones triangulitos (◀ / ▶)
  const nudge = (direction) => {
    pauseTemporarily(2000);
    if (singleSetWidth > 0 && direction < 0 && viewport.scrollLeft < 260) {
      viewport.scrollLeft += singleSetWidth;
    }
    const target = viewport.scrollLeft + direction * 260;
    viewport.scrollTo({ left: target, behavior: 'smooth' });
    setTimeout(() => {
      normalizeScroll();
      floatScroll = viewport.scrollLeft;
    }, 420);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => nudge(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => nudge(1));
});
