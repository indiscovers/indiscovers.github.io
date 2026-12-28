import { useRef, useState } from 'react';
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
    posts: tiktok.posts, hosts: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'] },
  { id:'twitter', name:'Twitter / X', handle:'@indiscovers', url:'https://x.com/indiscovers',
    posts: x.posts, hosts: ['x.com', 'www.x.com', 'twitter.com', 'www.twitter.com'] }
];

function visiblePosts({ posts, hosts }) {
  return posts.filter(post => {
    if (!post.visible || !post.title?.trim() || !URL.canParse(post.url)) return false;
    const link = new URL(post.url);
    return link.protocol === 'https:' && hosts.includes(link.hostname);
  }).slice(0, 3);
}

function Carousel({ profile, language, t }) {
  const { id, name } = profile;
  const posts = visiblePosts(profile);
  const count = posts.length;
  const [index, setIndex] = useState(0);
  const slides = useRef(null);
  const start = useRef(null);
  if (!count) return null;

  const move = delta => setIndex(current => (current + count + delta) % count);
  function onKeyDown(event) {
    if (count < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    move(delta);
    if (event.target.tagName === 'A') {
      requestAnimationFrame(() => slides.current?.children[(index + count + delta) % count]?.focus({ preventScroll: true }));
    }
  }

  function onTouchEnd(event) {
    const point = start.current;
    start.current = null;
    if (!point || count < 2) return;
    const dx = event.changedTouches[0].clientX - point.clientX;
    const dy = event.changedTouches[0].clientY - point.clientY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    event.preventDefault();
    move(dx < 0 ? 1 : -1);
  }

  return <div role="group" aria-label={name + ' · ' + t.latestContent} onKeyDown={onKeyDown}>
    <div ref={slides} className={social.slides}
      onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={onTouchEnd}>
      {posts.map((post, i) => {
        const title = (language === 'en' && post.titleEn?.trim()) || post.title.trim();
        const fallback = id === 'tiktok' ? t.videoTitle : t.postTitle;
        return <a key={i} className={social.pick} href={post.url} target="_blank" rel="noopener noreferrer"
          aria-hidden={i !== index} tabIndex={i === index ? 0 : -1}>
          {post.image?.startsWith('/uploads/') &&
            <img src={post.image} alt="" loading="lazy" width={id === 'tiktok' ? 90 : 320} height={id === 'tiktok' ? 160 : 180}
              onError={event => { event.currentTarget.hidden = true; }} />}
          <div>
            <small>{t.latestContent}</small>
            <h3>{URL.canParse(title) ? fallback : title}</h3>
            <span>{id === 'tiktok' ? t.watch : t.readPost} ↗</span>
          </div>
        </a>;
      })}
    </div>
    {count > 1 && <div className={social.navigation}>
      <span className={social.count} aria-live="polite" aria-atomic="true">0{index + 1} / 0{count}</span>
      <div className={social.dots}>
        {posts.map((post, i) => <button key={i} type="button" aria-label={t.goToPost + ' ' + (i + 1)}
          aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)} />)}
      </div>
      <div className={social.arrows}>
        <button type="button" aria-label={t.previousPost} onClick={() => move(-1)}>←</button>
        <button type="button" aria-label={t.nextPost} onClick={() => move(1)}>→</button>
      </div>
    </div>}
  </div>;
}

function Profile({ profile, language, t }) {
  const { id, name, handle, url } = profile;
  return <article className={social.card} data-platform={id}>
    <a href={url} target="_blank" rel="noopener noreferrer" className={social.profile}>
      <PlatformIcon type={id}/>
      <span className={social.platform}><strong>{name}</strong><small>{handle}</small></span>
      <span className={social.visit}>{t.viewProfile} <span aria-hidden="true">↗</span></span>
    </a>
    <Carousel profile={profile} language={language} t={t} />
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
