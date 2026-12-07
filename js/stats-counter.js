/**
 * js/stats-counter.js — Animación ascendente de contadores numéricos (`[data-counter]`)
 *
 * Importante: el valor objetivo se lee de `data-counter="..."` (no del texto interno).
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /**
   * Anima un número desde 0 hasta target con easing
   * @param {HTMLElement} el - Elemento donde se muestra el número
   * @param {number} target - Número destino
   * @param {string} prefix - Prefijo (ej. "+")
   * @param {string} suffix - Sufijo (ej. "%", "k")
   * @param {number} duration - Duración en ms
   */
  function animateCounter(el, target, prefix = '', suffix = '', duration = 1800) {
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * target);

      el.textContent = `${prefix}${current.toLocaleString()}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
      }
    };

    requestAnimationFrame(tick);
  }

  /* ── Observe stat counters ── */
  const counters = document.querySelectorAll('[data-counter]');

  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        observer.unobserve(entry.target);

        const target = parseInt(entry.target.dataset.counter, 10);
        if (!Number.isFinite(target)) return;
        const prefix = entry.target.dataset.prefix || '';
        const suffix = entry.target.dataset.suffix || '';
        const duration = parseInt(entry.target.dataset.duration || 1800, 10);

        animateCounter(entry.target, target, prefix, suffix, duration);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));

});
