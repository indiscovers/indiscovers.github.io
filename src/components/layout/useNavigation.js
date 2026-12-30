import { useLayoutEffect, useState } from 'react';
import { navigation } from '../../config/navigation.js';

function findSections() {
  return navigation.map(({ id }) => document.getElementById(id)).filter(Boolean);
}

export default function useNavigation(progress) {
  const [active, setActive] = useState('');
  const [compact, setCompact] = useState(false);
  const [links, setLinks] = useState(navigation);

  useLayoutEffect(() => {
    let sections = findSections();
    let frame = 0;
    let target = location.hash.slice(1);
    let previous = window.scrollY;
    function update() {
      frame = 0;
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const y = Math.max(0, Math.min(max, window.scrollY));
      const ratio = max ? y / max : 0;
      progress.current.style.setProperty('transform', 'scaleX(' + ratio + ')');
      setCompact(y > 28);

      // Reserve room for each section even when several fit in one viewport.
      const gap = Math.min(max / (sections.length + 1), innerHeight * 0.23);
      let current = '';
      sections.forEach((el, i) => {
        const remaining = sections.length - i - 1;
        const threshold = Math.min(el.offsetTop - innerHeight * 0.37, max - remaining * gap);
        if (y > 1 && y >= threshold - 1) current = el.id;
      });
      if (y < previous - 1 && y < max - 2) target = '';
      previous = y;
      const requested = sections.find((el) => el.id === target);
      // Anchor links can share the same final scroll position on short pages.
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      if (requested && Math.abs(y - Math.min(max, requested.offsetTop - padding)) < 3) {
        current = requested.id;
      }
      setActive(current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function select(event) {
      const hash = event.target.closest?.('a[href^="#"]')?.hash;
      if (hash) {
        target = hash.slice(1);
        schedule();
      }
    }
    function hashChange() {
      target = location.hash.slice(1);
      schedule();
    }
    const observer = new ResizeObserver(() => {
      sections = findSections();
      setLinks(
        sections.length === navigation.length
          ? navigation
          : navigation.filter(({ id }) => sections.some((el) => el.id === id)),
      );
      schedule();
    });
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', hashChange);
    document.addEventListener('click', select);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', hashChange);
      document.removeEventListener('click', select);
    };
  }, [progress]);
  return { active, compact, links };
}
