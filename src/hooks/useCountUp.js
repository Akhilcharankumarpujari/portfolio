import { useEffect, useRef, useState } from 'react';

/**
 * Animates numeric counters (supporting integers and decimals) or typing text when visible.
 */
export function useAnimatedValue(ref, { count, text, threshold = 0.4 }) {
  const [display, setDisplay] = useState(() => (text ? '—' : '0'));
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let rafId = null;
    let intervalId = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated.current) return;
          hasAnimated.current = true;
          observer.unobserve(entry.target);

          if (text) {
            let idx = 0;
            setDisplay('');
            intervalId = setInterval(() => {
              idx += 1;
              setDisplay(text.slice(0, idx));
              if (idx >= text.length) clearInterval(intervalId);
            }, 80);
            return;
          }

          if (count !== undefined) {
            const target = parseFloat(count);
            if (Number.isNaN(target)) return;
            const decimals = (String(count).split('.')[1] || '').length;
            const duration = 1600;
            const startTime = performance.now();

            const step = (now) => {
              const p = Math.min((now - startTime) / duration, 1);
              const ease = 1 - Math.pow(1 - p, 3);
              const val = ease * target;
              setDisplay(decimals ? val.toFixed(decimals) : String(Math.round(val)));
              if (p < 1) {
                rafId = requestAnimationFrame(step);
              } else {
                setDisplay(String(count));
              }
            };
            rafId = requestAnimationFrame(step);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [ref, count, text, threshold]);

  return display;
}
