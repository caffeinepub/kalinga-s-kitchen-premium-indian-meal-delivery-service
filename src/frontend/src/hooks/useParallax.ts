import { useEffect, useRef, useState } from 'react';

interface ParallaxOptions {
  speed?: number; // Multiplier for parallax effect (0.1 = very subtle, 0.5 = moderate)
  direction?: 'up' | 'down'; // Direction of parallax movement
  disabled?: boolean; // Manual disable
}

export function useParallax(options: ParallaxOptions = {}) {
  const { speed = 0.3, direction = 'up', disabled = false } = options;
  const elementRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check for prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (disabled || prefersReducedMotion) {
      setOffset(0);
      return;
    }

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (elementRef.current) {
            const rect = elementRef.current.getBoundingClientRect();
            const elementTop = rect.top;
            const elementHeight = rect.height;
            const windowHeight = window.innerHeight;

            // Only calculate parallax when element is in viewport
            if (elementTop < windowHeight && elementTop + elementHeight > 0) {
              // Calculate scroll progress relative to element position
              const scrollProgress = (windowHeight - elementTop) / (windowHeight + elementHeight);
              const parallaxOffset = scrollProgress * 100 * speed;
              
              setOffset(direction === 'up' ? -parallaxOffset : parallaxOffset);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    // Initial calculation
    handleScroll();

    // Use passive listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [speed, direction, disabled, prefersReducedMotion]);

  return {
    ref: elementRef,
    offset: prefersReducedMotion || disabled ? 0 : offset,
    style: {
      transform: prefersReducedMotion || disabled ? 'none' : `translateY(${offset}px)`,
      willChange: prefersReducedMotion || disabled ? 'auto' : 'transform',
    },
  };
}
