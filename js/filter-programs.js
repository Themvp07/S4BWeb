/**
 * js/filter-programs.js — Filtrado interactivo de áreas en Zona Builder (index.html)
 *
 * Filtra tarjetas `.program-card` por `data-category` manteniendo atributos `aria-pressed`
 * y cancelando temporizadores previos para evitar condiciones de carrera en clics rápidos.
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  const filterButtons = document.querySelectorAll('.filter-btn');
  const programCards  = document.querySelectorAll('.program-card');

  if (!filterButtons.length || !programCards.length) return;

  const timers = new WeakMap();

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active & aria-pressed state
      filterButtons.forEach(btn => {
        const isCurrent = btn === button;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-pressed', String(isCurrent));
      });

      const filter = button.getAttribute('data-filter');
      let visibleIndex = 0;

      // Filter cards with animation (cancelling any pending timer)
      programCards.forEach(card => {
        const prevTimer = timers.get(card);
        if (prevTimer) clearTimeout(prevTimer);

        const category = card.getAttribute('data-category');
        const match = filter === 'all' || category === filter;

        if (match) {
          const delay = visibleIndex * 60;
          visibleIndex++;
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';

          const timer = setTimeout(() => {
            card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, delay + 16);
          timers.set(card, timer);
        } else {
          card.style.transition = 'opacity 0.2s ease';
          card.style.opacity = '0';
          const timer = setTimeout(() => {
            card.style.display = 'none';
          }, 200);
          timers.set(card, timer);
        }
      });
    });
  });
});
