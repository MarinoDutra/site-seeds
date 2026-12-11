/**
 * scrollTransitions.js — SEEDS Tecnologia
 * Animações de entrada ao rolar a página via GSAP + ScrollTrigger.
 *
 * Comportamento:
 *  - Fade-up: elementos .fade-up revelados via ScrollTrigger.
 *  - Equipe e Serviços: cabeçalhos e cards entram com fade/stagger.
 *  - Sem pin/parallax no Hero: as seções rolam normalmente, sem deslizar por cima.
 *  - prefers-reduced-motion: animações de scroll desabilitadas.
 *
 * Uso:
 *   import { initScrollTransitions } from './scrollTransitions';
 *   const cleanup = initScrollTransitions();
 *   // cleanup() ao desmontar o componente
 */

export function initScrollTransitions() {
  const gsap          = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger) return null;

  // Registra o plugin (idempotente)
  gsap.registerPlugin(ScrollTrigger);

  // Respeita prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return null;

  /* ====================================================================
     Aguarda o próximo frame para garantir que o DOM do React está pronto
     ==================================================================== */
  let rafId = null;

  const run = () => {

    /* ------------------------------------------------------------------
       Revelações fade-up via ScrollTrigger
       (team-card, service-card e headers são tratados separadamente)
       ------------------------------------------------------------------ */

    /* Cabeçalho unificado da equipe */
    const teamHeader = document.querySelector('.team-unified-header');
    if (teamHeader) {
      teamHeader.classList.remove('fade-up');
      gsap.fromTo(teamHeader,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.0, ease: 'power4.out',
          scrollTrigger: { trigger: teamHeader, start: 'top 85%', once: true }
        }
      );
    }

    /* Cards da equipe em stagger */
    const teamCards = document.querySelectorAll('.team-card');
    if (teamCards.length > 0) {
      teamCards.forEach(c => c.classList.remove('fade-up'));
      gsap.fromTo(teamCards,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.95, stagger: 0.08, ease: 'power4.out',
          scrollTrigger: { trigger: '.team-cards-grid', start: 'top 82%', once: true }
        }
      );
    }

    /* Cabeçalho de serviços */
    const servicesHeader = document.querySelector('.js-services-header');
    if (servicesHeader) {
      servicesHeader.classList.remove('fade-up');
      gsap.fromTo(servicesHeader,
        { y: 45, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.0, ease: 'power4.out',
          scrollTrigger: { trigger: servicesHeader, start: 'top 82%', once: true }
        }
      );
    }

    /* Cards de serviços em stagger */
    const serviceCards = document.querySelectorAll('.js-service-card');
    if (serviceCards.length > 0) {
      serviceCards.forEach(c => c.classList.remove('fade-up'));
      gsap.fromTo(serviceCards,
        { y: 55, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.05, stagger: 0.15, ease: 'power4.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%', once: true }
        }
      );
    }

    /* Fade-up genérico para todos os demais elementos .fade-up */
    document.querySelectorAll('.fade-up').forEach((el, i) => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power4.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        }
      );
      el.classList.remove('fade-up');
    });

    /* Força recalculo depois de tudo montado */
    ScrollTrigger.refresh();
  };

  // Aguarda 2 frames para o React terminar de renderizar
  rafId = requestAnimationFrame(() => requestAnimationFrame(run));

  /* Cleanup: mata todos os ScrollTriggers criados por esta função */
  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    ScrollTrigger.getAll().forEach(t => t.kill());
  };
}
