import { useRef } from 'react';
import Icon from '../ui/Icon.jsx';
import styles from './ThemeSwitch.module.css';

const dragThreshold = 5;

export default function ThemeSwitch({ t, theme, setTheme }) {
  const dark = theme === 'dark';
  const gesture = useRef(null);
  const ignoreClick = useRef(false);

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { id: event.pointerId, startX: event.clientX, dragging: false };
    ignoreClick.current = false;
  }

  function moveDrag(event) {
    const current = gesture.current;
    if (current?.id !== event.pointerId) return;
    const delta = event.clientX - current.startX;
    if (!current.dragging && Math.abs(delta) < dragThreshold) return;
    current.dragging = true;
    event.currentTarget.style.setProperty('--drag', delta + 'px');
  }

  function endDrag(event) {
    const current = gesture.current;
    if (current?.id !== event.pointerId) return;
    if (current.dragging) {
      ignoreClick.current = true;
      const delta = event.clientX - current.startX;
      if (Math.abs(delta) >= event.currentTarget.offsetWidth / 4) {
        setTheme(delta > 0 ? 'dark' : 'light');
      }
    } else if (event.pointerType === 'touch') {
      // A quick tap following a swipe may not generate a click.
      ignoreClick.current = true;
      setTheme(dark ? 'light' : 'dark');
    }
  }

  function resetDrag(event) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    event.currentTarget.style.removeProperty('--drag');
  }

  function toggleTheme(event) {
    // Keyboard clicks have detail 0 and never belong to a pointer gesture.
    if (event.detail && ignoreClick.current) return;
    setTheme(dark ? 'light' : 'dark');
  }

  return (
    <button
      type="button"
      role="switch"
      aria-label={t.themeLabel}
      aria-checked={dark}
      title={dark ? t.lightMode : t.themeLabel}
      className={styles.toggle}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onLostPointerCapture={resetDrag}
      onClick={toggleTheme}
    >
      <span className={styles.track}>
        <Icon name="sun" size={20} />
        <Icon name="moon" size={18} />
      </span>
    </button>
  );
}
