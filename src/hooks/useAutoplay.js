import { useEffect, useEffectEvent, useState } from 'react';

const INTERVAL_MS = 8000;

export default function useAutoplay(slides, enabled, index, reading, onAdvance) {
  const advance = useEffectEvent(onAdvance);
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      if (motion.matches) setPaused(true);
    };
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.5;
        update();
      },
      { threshold: 0.5 },
    );
    observer.observe(slides.current);
    motion.addEventListener('change', stop);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', stop);
      document.removeEventListener('visibilitychange', update);
    };
  }, [enabled, slides]);

  useEffect(() => {
    if (!enabled || paused || reading || !visible) return;
    const timer = setTimeout(() => advance(), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [enabled, paused, reading, visible, index]);

  return [paused, setPaused];
}
