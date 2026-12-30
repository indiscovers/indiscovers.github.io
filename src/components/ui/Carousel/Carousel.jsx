import { useRef, useState } from 'react';
import CarouselControls from './CarouselControls.jsx';
import useAutoplay from './useAutoplay.js';
import useSwipe from './useSwipe.js';
import styles from './Carousel.module.css';

export default function Carousel({ items, renderSlide, name, labels, settings, suspended }) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const slides = useRef(null);
  const [reading, setReading] = useState(false);
  const [focused, setFocused] = useState(false);

  function nextIndex(current, delta) {
    return (current + count + delta) % count;
  }

  function move(delta) {
    if (!delta || count < 2) return;
    setDirection(Math.sign(delta));
    setIndex((current) => nextIndex(current, delta));
  }

  const swipe = useSwipe(settings, move, setReading);
  const [paused, setPaused] = useAutoplay({
    slides,
    enabled: count > 1,
    index,
    reading: reading || focused || suspended,
    onAdvance: () => move(1),
    intervalMs: settings.intervalMs,
    visibilityThreshold: settings.visibilityThreshold,
  });

  function onKeyDown(event) {
    if (count < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    move(delta);
    if (slides.current.contains(event.target)) {
      requestAnimationFrame(() => {
        const next = slides.current?.children[nextIndex(index, delta)];
        (next?.querySelector('button') || next)?.focus({ preventScroll: true });
      });
    }
  }

  if (!count) return null;
  return (
    <div role="group" aria-label={name + ' · ' + labels.group} onKeyDown={onKeyDown}>
      <div
        ref={slides}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setReading(true);
        }}
        onPointerLeave={() => setReading(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        data-direction={direction}
        className={styles.slides}
        {...swipe}
      >
        {items.map((item, i) => renderSlide(item, i === index, i))}
      </div>
      {count > 1 && (
        <CarouselControls
          count={count}
          index={index}
          move={move}
          name={name}
          labels={labels}
          paused={paused}
          onToggle={() => setPaused((value) => !value)}
        />
      )}
    </div>
  );
}
