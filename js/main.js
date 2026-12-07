/**
 * js/main.js — Controlador global compartido por todas las páginas
 *
 * Responsabilidades:
 *  - Efecto translúcido del navbar al hacer scroll.
 *  - Menú hamburguesa móvil (apertura, cierre al navegar o al hacer clic fuera).
 *  - Scroll-spy para sombrear automáticamente la sección activa en el navbar.
 *  - Aparición animada de bloques al entrar en viewport (IntersectionObserver).
 *  - Notificaciones suaves para los botones de Comunidad y "Muy pronto..." (Modo Beta).
 */
'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  /* ── Mobile menu ── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Active nav link (scroll-spy for home sections) ── */
  const sectionNavLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]')
  ).filter(link => link.getAttribute('href').length > 1);

  if (sectionNavLinks.length > 0) {
    const sectionIds = [...new Set(sectionNavLinks.map(l => l.getAttribute('href').slice(1)))];
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter(Boolean);

    const setActiveSection = (activeId) => {
      sectionNavLinks.forEach(link => {
        const isMatch = activeId && link.getAttribute('href') === `#${activeId}`;
        link.classList.toggle('active', Boolean(isMatch));
      });
    };

    const updateActiveFromScroll = () => {
      const scrollPos = window.scrollY + 160;
      const nearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 40);

      let currentId = null;
      if (nearBottom && sections.length > 0) {
        currentId = sections[sections.length - 1].id;
      } else {
        for (const section of sections) {
          if (section.offsetTop <= scrollPos) {
            currentId = section.id;
          }
        }
      }
      setActiveSection(currentId);
    };

    sectionNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        setActiveSection(link.getAttribute('href').slice(1));
      });
    });

    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('hashchange', () => {
      const hashId = window.location.hash.slice(1);
      if (sectionIds.includes(hashId)) {
        setActiveSection(hashId);
      } else {
        updateActiveFromScroll();
      }
    });

    if (window.location.hash && sectionIds.includes(window.location.hash.slice(1))) {
      setActiveSection(window.location.hash.slice(1));
    } else {
      updateActiveFromScroll();
    }
  }

  /* ── Intersection Observer — Animate on scroll ── */
  const animatedEls = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedEls.forEach(el => observer.observe(el));

  /* ── Community CTA smooth notification ── */
  const ctaFinalBtn = document.getElementById('cta-final-primary');
  const communityJoinMsg = document.getElementById('community-join-msg');

  if (ctaFinalBtn && communityJoinMsg) {
    let joinMsgTimer = null;

    ctaFinalBtn.addEventListener('click', () => {
      clearTimeout(joinMsgTimer);
      communityJoinMsg.classList.add('is-visible');
      joinMsgTimer = setTimeout(() => {
        communityJoinMsg.classList.remove('is-visible');
      }, 4000);
    });
  }

  /* ── Coming Soon buttons (Modo Beta — Hackathon) ── */
  const comingSoonBtns = document.querySelectorAll('[data-coming-soon]');

  if (comingSoonBtns.length > 0) {
    const toast = document.createElement('div');
    toast.className = 'coming-soon-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);

    let toastTimer = null;

    comingSoonBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        clearTimeout(toastTimer);
        toast.textContent = btn.getAttribute('data-coming-soon') || 'Muy pronto...';

        // Posicionar justo debajo y centrado respecto al botón presionado
        const rect = btn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const topY = rect.bottom + 10;
        const safeX = Math.max(90, Math.min(window.innerWidth - 90, centerX));

        toast.style.left = `${safeX}px`;
        toast.style.top = `${topY}px`;
        toast.classList.add('is-visible');

        toastTimer = setTimeout(() => {
          toast.classList.remove('is-visible');
        }, 3000);
      });
    });
  }

  /* ── Stagger delay for grid children ── */
  document.querySelectorAll('.stagger-children > *').forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.08}s`;
  });

});
