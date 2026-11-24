/**
 * Preloader — Estilo Davide Cattaneo (Código fornecido pela amiga)
 * 4 dots de canto piscando · labels topo/base · logo fragmentado com clip vertical
 */
import React, { useEffect, useRef } from 'react';

export default function Preloader({ onFinish }) {
  const loaderRef = useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    const dcLoader = loaderRef.current;
    if (!dcLoader) return;

    const dcLogoWrap = dcLoader.querySelector('#dcLoaderLogoWrap');
    const dcFrags = Array.from(dcLoader.querySelectorAll('.logo-frag'));
    const dcDots = dcLoader.querySelectorAll('.dc-loader-dot');
    const dcLabels = dcLoader.querySelectorAll('.dc-loader-label');

    if (gsap) {
      gsap.set(dcFrags, { opacity: 0, y: 40 });
      gsap.set(dcLabels, { opacity: 0, y: 8 });
      gsap.set(dcDots, { opacity: 0, scale: 0.5 });

      const loaderTl = gsap.timeline({
        onComplete: () => {
          dcLoader.style.display = 'none';
          document.body.classList.remove('is-loading');
          if (onFinish) onFinish();
        },
      });

      loaderTl
        /* 1. Dots aparecem e piscam com glow */
        .to(
          dcDots,
          {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            stagger: { each: 0.07, from: 'random' },
            ease: 'power2.out',
          },
          0
        )
        .to(
          dcDots,
          {
            boxShadow: '0 0 14px 4px rgba(20,139,150,0.9)',
            duration: 0.18,
            repeat: 3,
            yoyo: true,
            ease: 'none',
            stagger: { each: 0.09, from: 'random' },
          },
          0.1
        )
        /* 2. Labels surgem */
        .to(
          dcLabels,
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power3.out' },
          0.35
        )
        /* 3. Fragmentos do logo se montam */
        .to(
          dcFrags,
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' },
          0.4
        )
        /* 4. Labels + dots colapsam */
        .to(
          [...dcDots, ...dcLabels],
          { scale: 0, opacity: 0, duration: 0.5, ease: 'power4.inOut' },
          1.6
        )
        /* 5. Logo colapsa com rotação */
        .to(
          dcLogoWrap,
          { scale: 0, rotation: 180, duration: 0.7, ease: 'power4.in' },
          1.85
        )
        /* 6. Overlay some */
        .to(
          dcLoader,
          { autoAlpha: 0, duration: 1.1, ease: 'power2.inOut' },
          2.3
        );
    } else {
      setTimeout(() => {
        dcLoader.style.opacity = '0';
        dcLoader.style.visibility = 'hidden';
        setTimeout(() => {
          dcLoader.style.display = 'none';
          document.body.classList.remove('is-loading');
          if (onFinish) onFinish();
        }, 500);
      }, 1500);
    }

    // Failsafe 4s
    const timer = setTimeout(() => {
      if (dcLoader && dcLoader.style.display !== 'none') {
        dcLoader.style.display = 'none';
        document.body.classList.remove('is-loading');
        if (onFinish) onFinish();
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      ref={loaderRef}
      className="dc-loader"
      id="dcLoader"
      role="status"
      aria-live="polite"
      aria-label="Carregando SEEDS Tecnologia"
    >
      <div className="dc-loader-grid" aria-hidden="true" />

      {/* 4 Pontos de Canto */}
      <div className="dc-loader-dot" data-corner="tl" aria-hidden="true" />
      <div className="dc-loader-dot" data-corner="tr" aria-hidden="true" />
      <div className="dc-loader-dot" data-corner="bl" aria-hidden="true" />
      <div className="dc-loader-dot" data-corner="br" aria-hidden="true" />

      {/* Label Topo */}
      <div className="dc-loader-label" data-pos="top" aria-hidden="true">
        SEEDS TECNOLOGIA
      </div>

      {/* Logo com 8 Fragmentos */}
      <div className="dc-loader-logo-wrap" id="dcLoaderLogoWrap">
        <div className="logo-frag frag-1" />
        <div className="logo-frag frag-2" />
        <div className="logo-frag frag-3" />
        <div className="logo-frag frag-4" />
        <div className="logo-frag frag-5" />
        <div className="logo-frag frag-6" />
        <div className="logo-frag frag-7" />
        <div className="logo-frag frag-8" />
      </div>

      {/* Label Base */}
      <div className="dc-loader-label" data-pos="bottom" aria-hidden="true">
        EMPRESA JÚNIOR DE ENGENHARIA &amp; TECNOLOGIA
      </div>
    </div>
  );
}
