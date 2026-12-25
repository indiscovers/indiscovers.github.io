import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { translations } from './translations.js';
import './global.css';
import layout from './Layout.module.css';
import header from './Header.module.css';
import hero from './Hero.module.css';
import section from './Section.module.css';
import social from './Social.module.css';
import contact from './Contact.module.css';
import footer from './Footer.module.css';

const cx = (...classes) => classes.filter(Boolean).join(' ');

const asset = name => `${import.meta.env.BASE_URL}assets/${name}`;
const readPreference = key => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const savePreference = (key, value) => {
  try { localStorage.setItem(key, value); } catch {}
};

function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(section.revealIn);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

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

function Header({ t, language, setLanguage, theme, setTheme }) {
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

function InteractiveArt({ alt }) {
  const ref = useRef(null);
  const move = event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
    ref.current?.style.setProperty('--shift-x', `${x}px`);
    ref.current?.style.setProperty('--shift-y', `${y}px`);
    ref.current?.classList.add(hero.moving);
  };
  const reset = () => {
    ref.current?.style.setProperty('--shift-x', '0px');
    ref.current?.style.setProperty('--shift-y', '0px');
    ref.current?.classList.remove(hero.moving);
  };
  return <div className={hero.art} ref={ref} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
    <img className={hero.landscape} src={asset('platformer.png')} alt={alt} width="1280" height="1280" />
  </div>;
}

function Hero({ t }) {
  return <section className={cx(hero.hero, layout.wrap)} aria-labelledby="hero-title">
    <div className={hero.copy}>
      <div className={hero.eyebrow}><span className={hero.statusDot}></span> GAME CONTENT CREATOR</div>
      <h1 id="hero-title" className={hero.title}><span>{t.heroLine1}</span><br /><span>{t.heroLine2}</span><em>{t.heroAccent}</em></h1>
      <p>{t.intro}</p>
      <div className={hero.actions}>
        <a className={hero.primary} href="#social">{t.followBrand} <span aria-hidden="true">↗</span></a>
        <a className={hero.textLink} href="#about">{t.meet} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <InteractiveArt alt={t.artAlt} />
  </section>;
}

function SectionHead({ children }) {
  return <div className={section.head}><span className={section.index}>{children}</span><span className={section.rule}></span></div>;
}

function About({ t }) {
  return <section id="about" className={cx(section.about, layout.wrap)} data-reveal>
    <SectionHead>{t.aboutIndex}</SectionHead>
    <div className={section.aboutGrid}>
      <h2>{t.aboutHeading}<br />Indiscovers<span className={layout.dot}>.</span></h2>
      <p>{t.aboutText}</p>
    </div>
  </section>;
}

function PlatformIcon({ type }) {
  return <span className={social.icon}>
    {type === 'tiktok'
      ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 5 7 5v4c-3 0-5-1-7-3" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      : <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 3h5.5l5.3 7.1L20 3h2l-7.3 8.7L22 21h-5.5l-5.8-7.8L4 21H2l7.8-9.3L3 3zm3.1 1.6 11.2 14.8h1.6L7.7 4.6H6.1z" /></svg>}
  </span>;
}

function Social({ t }) {
  const platforms = [
    { id: 'tiktok', name: 'TikTok', label: t.tiktok, url: 'https://www.tiktok.com/@indiscoverss' },
    { id: 'twitter', name: 'Twitter / X', label: t.twitter, url: 'https://x.com/indiscovers' }
  ];
  return <section id="social" className={social.social} data-reveal><div className={layout.wrap}>
    <SectionHead>{t.socialIndex}</SectionHead>
    <div className={social.title}><h2>{t.socialHeading}<span className={layout.dot}>.</span></h2><p>{t.socialText}</p></div>
    <div className={social.cards}>{platforms.map(p => <a key={p.id} className={social.card} href={p.url} target="_blank" rel="noopener noreferrer">
      <PlatformIcon type={p.id} /><span className={social.platform}><strong>{p.name}</strong><small>{p.label}</small></span><span className={social.arrow} aria-hidden="true">↗</span>
    </a>)}</div>
  </div></section>;
}

function Contact({ t }) {
  const [feedback, setFeedback] = useState('');
  const address = useRef(null);
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(''), 4500);
    return () => clearTimeout(timer);
  }, [feedback]);
  const copyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText('indiscovers@gmail.com');
        copied = true;
      }
    } catch {}
    if (!copied) {
      const field = document.createElement('textarea');
      field.value = 'indiscovers@gmail.com';
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
    }
    if (!copied && address.current) {
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
    setFeedback(copied ? 'copied' : 'manual');
  };
  return <section id="contact" className={cx(contact.contact, layout.wrap)} data-reveal>
    <SectionHead>{t.contactIndex}</SectionHead>
    <div className={contact.panel}>
      <div><h2>{t.contactHeading}</h2><p>{t.contactText}</p></div>
      <div className={contact.actions}>
        <a className={contact.email} href="mailto:indiscovers@gmail.com"><span ref={address}>indiscovers@gmail.com</span><span aria-hidden="true">↗</span></a>
        <button className={contact.copy} type="button" onClick={copyEmail}>{t.copyEmail}</button>
        <span className={contact.feedback} role="status" aria-live="polite">{feedback ? t[feedback] : ''}</span>
      </div>
    </div>
  </section>;
}

function App() {
  const [language, setLanguage] = useState(() => readPreference('indiscovers-language') === 'en' ? 'en' : 'id');
  const [theme, setTheme] = useState(() => {
    const saved = readPreference('indiscovers-theme');
    return saved === 'dark' || saved === 'light' ? saved : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });
  useEffect(() => {
    document.documentElement.lang = language;
    savePreference('indiscovers-language', language);
  }, [language]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101e2b' : '#f1efe8');
    savePreference('indiscovers-theme', theme);
  }, [theme]);
  useReveal();
  const t = { ...translations[language],
    ...(language === 'id'
      ? { artAlt:'Logo Indiscovers dalam adegan game platformer pixel art', lightMode:'Aktifkan mode terang', copyEmail:'Salin email', copied:'Email berhasil disalin.', manual:'Email dipilih. Salin secara manual.', openMenu:'Buka navigasi', closeMenu:'Tutup navigasi' }
      : { artAlt:'Indiscovers logo in a pixel art platformer scene', lightMode:'Enable light mode', copyEmail:'Copy email', copied:'Email copied.', manual:'Email selected. Copy it manually.', openMenu:'Open navigation', closeMenu:'Close navigation' })
  };
  return <div id="home">
    <Header t={t} language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} />
    <main><Hero t={t} /><About t={t} /><Social t={t} /><Contact t={t} /></main>
    <footer className={cx(footer.footer, layout.wrap)}>
      <a className={layout.brand} href="#home"><img src={asset('logo.png')} alt="" width="26" height="26" /><span>indiscovers<span className={layout.dot}>.</span></span></a>
      <span>© {new Date().getFullYear()} Indiscovers</span>
      <a href="#home">{t.backTop} ↑</a>
    </footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App />);

