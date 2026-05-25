import { useRef, useState, useEffect, RefObject } from 'react';

/**
 * Hook genérico para revelar elementos con IntersectionObserver.
 * T: tipo del elemento HTML al que se adjunta el ref (default: HTMLDivElement).
 * Dispara una sola vez y deja de observar.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.18,
  rootMargin = '0px',
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}
