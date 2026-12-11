/**
 * useScrollTransitions — Hook React para inicializar as transições
 * sliding-deck do GSAP + ScrollTrigger na página inicial.
 *
 * Deve ser chamado apenas dentro do componente HomePage.
 * O cleanup é feito automaticamente ao desmontar.
 */
import { useEffect } from 'react';
import { initScrollTransitions } from './scrollTransitions';

export function useScrollTransitions() {
  useEffect(() => {
    const cleanup = initScrollTransitions();
    return () => {
      if (cleanup) cleanup();
    };
  }, []); // roda apenas na montagem
}
