import { useRef } from 'react';

export default function useSwipe({ swipeDistance, swipeRatio }, move, setReading) {
  const start = useRef(null);

  function onTouchStart(event) {
    setReading(true);
    start.current = event.touches.length === 1 ? event.touches[0] : null;
  }

  function onTouchCancel() {
    setReading(false);
    start.current = null;
  }

  function onTouchEnd(event) {
    const point = start.current;
    onTouchCancel();
    if (!point) return;
    const dx = event.changedTouches[0].clientX - point.clientX;
    const dy = event.changedTouches[0].clientY - point.clientY;
    if (Math.abs(dx) < swipeDistance || Math.abs(dx) < Math.abs(dy) * swipeRatio) return;
    move(dx < 0 ? 1 : -1);
  }

  return { onTouchStart, onTouchCancel, onTouchEnd };
}
