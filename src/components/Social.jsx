import tiktok from '../content/tiktok.json';
import x from '../content/x.json';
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

const profiles = [
  { id:'tiktok', name:'TikTok', handle:'@indiscoverss', url:'https://www.tiktok.com/@indiscoverss',
    post: tiktok, hosts: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'] },
  { id:'twitter', name:'Twitter / X', handle:'@indiscovers', url:'https://x.com/indiscovers',
    post: x, hosts: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'] }
];

function Profile({ profile, language, t }) {
  const { id, name, handle, url, post, hosts } = profile;
  const title = (language === 'en' && post.titleEn?.trim()) || post.title?.trim();
  const link = URL.canParse(post.url) ? new URL(post.url) : null;
  const showPost = post.visible === true && title && link?.protocol === 'https:' && hosts.includes(link.hostname);
  return <article className={social.card} data-platform={id}>
    <a href={url} target="_blank" rel="noopener noreferrer" className={social.profile}>
      <PlatformIcon type={id}/>
      <span className={social.platform}><strong>{name}</strong><small>{handle}</small></span>
      <span className={social.visit}>{t.viewProfile} <span aria-hidden="true">↗</span></span>
    </a>
    {showPost && <a className={social.pick} href={link.href} target="_blank" rel="noopener noreferrer">
      {post.image?.startsWith('/uploads/') &&
        <img key={post.image} src={post.image} alt="" loading="lazy" width={id === 'tiktok' ? 90 : 320} height={id === 'tiktok' ? 160 : 180}
          onError={event => { event.currentTarget.hidden = true; }} />}
      <div>
        <small>{t.latestContent}</small>
        <h3>{title}</h3>
        <span>{id === 'tiktok' ? t.watch : t.readPost} ↗</span>
      </div>
    </a>}
  </article>;
}

export default function Social({ t, language }) {
  return <section id="social" className={social.social} data-reveal><div className={layout.wrap}>
    <SectionHead>{t.socialIndex}</SectionHead>
    <div className={social.title}><h2>{t.socialHeading}<span className={layout.dot}>.</span></h2></div>
    <div className={social.cards}>{profiles.map(profile =>
      <Profile key={profile.id} profile={profile} language={language} t={t}/>
    )}</div>
  </div></section>;
}
