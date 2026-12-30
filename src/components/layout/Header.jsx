import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useNavigation from './useNavigation.js';
import { languages } from '../../config/site.js';
import { cx } from '../../utils/cx.js';
import { IconButton } from '../ui/Button.jsx';
import BrandLink from './BrandLink.jsx';
import Container from './Container.jsx';
import header from './Header.module.css';

export default function Header({ t, language, setLanguage, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const progress = useRef(null);
  const nav = useRef(null);
  const toggle = useRef(null);
  const { active, compact, links } = useNavigation(progress);
  useLayoutEffect(() => {
    const bar = nav.current;
    const measure = () => {
      const item = bar.querySelector('[aria-current]');
      if (!item) return;
      bar.style.setProperty('--left', item.offsetLeft + 'px');
      bar.style.setProperty('--width', item.offsetWidth + 'px');
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active, language, links]);
  useEffect(() => {
    if (!menuOpen) return;
    function close(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggle.current.focus();
      }
      if (
        e.type === 'pointerdown' &&
        !e.target.closest('#mobile-navigation, [aria-controls="mobile-navigation"]')
      )
        setMenuOpen(false);
    }
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', close);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', close);
    };
  }, [menuOpen]);
  const isDark = theme === 'dark';
  const themeLabel = isDark ? t.lightMode : t.themeLabel;
  function renderLinks(onClick) {
    return links.map(({ id, label }) => (
      <a
        key={id}
        href={`#${id}`}
        aria-current={active === id ? 'location' : undefined}
        onClick={onClick}
      >
        {t[label]}
      </a>
    ));
  }
  return (
    <div className={cx(header.shell, compact && header.scrolled)}>
      <Container as="header" className={header.header}>
        <BrandLink size={38} label={t.homeLabel} />
        <nav ref={nav} className={header.desktopNav} aria-label={t.navLabel}>
          {renderLinks()}
          <span className={header.underline} aria-hidden="true" />
        </nav>
        <div className={header.languageSwitch} role="group" aria-label={t.languageLabel}>
          {Object.entries(languages).map(([lang, label]) => (
            <button
              key={lang}
              type="button"
              lang={lang}
              aria-label={label}
              aria-pressed={language === lang}
              onClick={() => setLanguage(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        <IconButton
          className={header.themeToggle}
          icon={isDark ? 'sun' : 'moon'}
          label={themeLabel}
          title={themeLabel}
          aria-pressed={isDark}
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
        />
        <IconButton
          ref={toggle}
          className={header.menuToggle}
          icon={menuOpen ? 'times' : 'bars'}
          label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        />
        <nav
          id="mobile-navigation"
          className={header.mobileNav}
          aria-label={t.navLabel}
          hidden={!menuOpen}
        >
          {renderLinks(() => setMenuOpen(false))}
        </nav>
      </Container>
      <div ref={progress} className={header.progress} aria-hidden="true" />
    </div>
  );
}
