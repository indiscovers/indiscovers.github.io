import { useEffect, useState } from 'react';
import { cx, asset } from '../utils.js';
import layout from '../Layout.module.css';
import header from '../Header.module.css';

function ThemeIcon() {
  return <>
    <svg className={header.moon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14A8.5 8.5 0 0 1 10 3.5 8.5 8.5 0 1 0 20.5 14z" />
    </svg>
    <svg className={header.sun} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5m0-14.2-1.5 1.5M6.4 17.6l-1.5 1.5" />
    </svg>
  </>;
}

export default function Header({ t, language, setLanguage, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12);
  useEffect(() => {
    let previous = window.scrollY > 12;
    const onScroll = () => {
      const next = window.scrollY > 12;
      if (next !== previous) {
        previous = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [['about', 'aboutNav'], ['social', 'socialNav'], ['contact', 'contactNav']];
  return <div className={cx(header.shell, scrolled && header.scrolled)}><header className={cx(header.header, layout.wrap)}>
    <a className={layout.brand} href="#home" aria-label={t.homeLabel}>
      <img src={asset('logo.png')} alt="" width="38" height="38" />
      <span>indiscovers<span className={layout.dot}>.</span></span>
    </a>
    <nav className={header.desktopNav} aria-label={t.navLabel}>
      {links.map(([id, key]) => <a key={id} href={`#${id}`}>{t[key]}</a>)}
    </nav>
    <div className={header.languageSwitch} role="group" aria-label={t.languageLabel}>
      {['id', 'en'].map(lang => <button key={lang} type="button" lang={lang} aria-label={lang === 'id' ? 'Bahasa Indonesia' : 'English'} aria-pressed={language === lang} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}
    </div>
    <button className={header.themeToggle} type="button" aria-label={theme === 'dark' ? t.lightMode : t.themeLabel} title={theme === 'dark' ? t.lightMode : t.themeLabel} aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      <ThemeIcon />
    </button>
    <a className={header.cta} href="#social"><span>{t.follow}</span> <span aria-hidden="true">↗</span></a>
    <button className={header.menuToggle} type="button" aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
      <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
    </button>
    <nav id="mobile-navigation" className={header.mobileNav} aria-label={t.navLabel} hidden={!menuOpen}>
      {links.map(([id, key]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{t[key]}</a>)}
    </nav>
  </header></div>;
}
