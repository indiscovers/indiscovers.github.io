import { IconButton } from '../Button.jsx';
import styles from './Carousel.module.css';

export default function CarouselControls({ count, index, move, name, labels, paused, onToggle }) {
  const playbackLabel = paused ? labels.play : labels.pause;
  return (
    <div className={styles.navigation}>
      <button
        type="button"
        className={styles.playback}
        title={playbackLabel}
        aria-label={playbackLabel + ' · ' + name}
        onClick={onToggle}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path d={paused ? 'M4 2v14L16 9Z' : 'M3 2h4v14H3zM11 2h4v14h-4z'} />
        </svg>
      </button>
      <div className={styles.dots}>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={labels.goTo + ' ' + (i + 1)}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => move(i - index)}
          />
        ))}
      </div>
      <div className={styles.arrows}>
        <IconButton label={labels.previous} icon="arrow-left" onClick={() => move(-1)} />
        <IconButton label={labels.next} icon="arrow-right" onClick={() => move(1)} />
      </div>
    </div>
  );
}
