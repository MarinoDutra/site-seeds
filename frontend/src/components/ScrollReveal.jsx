/**
 * ScrollReveal — Componente de animação ao scroll.
 *
 * Usa IntersectionObserver para animar elementos quando
 * entram na viewport. A animação acontece apenas uma vez.
 */
import React, { useRef, useEffect, useState } from 'react';

/**
 * Wrapper que anima seus filhos ao entrarem na viewport.
 * @param {React.ReactNode} children - Conteúdo a ser animado
 * @param {string} className - Classes CSS extras
 * @param {number} delay - Atraso da animação em ms (padrão 0)
 * @param {number} threshold - Porcentagem visível para disparar (padrão 0.1)
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  threshold = 0.1,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Configura o observer para detectar quando o elemento entra na tela
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Para de observar após a primeira vez (animação única)
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);

    // Limpa o observer ao desmontar
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={`${isVisible ? 'scroll-visible' : 'scroll-hidden'} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

