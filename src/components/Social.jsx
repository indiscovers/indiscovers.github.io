import SectionHead from './SectionHead.jsx';
import layout from '../Layout.module.css';
import social from '../Social.module.css';

function PlatformIcon({ type }) {
  return <span className={social.icon}>
    {type === 'tiktok'
      ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v12a4 4 0 1 1-4-4m4-8c1 4 3 5 7 5v4c-3 0-5-1-7-3" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      : <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 3h5.5l5.3 7.1L20 3h2l-7.3 8.7L22 21h-5.5l-5.8-7.8L4 21H2l7.8-9.3L3 3zm3.1 1.6 11.2 14.8h1.6L7.7 4.6H6.1z" /></svg>}
  </span>;
}

export default function Social({ t }) {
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
