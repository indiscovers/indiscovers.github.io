import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import social from '../Social.module.css';
function visiblePosts({ posts, hosts }) {
  return posts
    .filter((post) => {
      if (!post.visible || !post.title?.trim() || !URL.canParse(post.url)) return false;
      const link = new URL(post.url);
      return link.protocol === 'https:' && hosts.includes(link.hostname);
    })
    .slice(0, 3);
}

export default function Carousel({ profile, language, t }) {
  const { id, name } = profile;
  const posts = visiblePosts(profile);
  const count = posts.length;
  const [index, setIndex] = useState(0);
  const slides = useRef(null);
  const start = useRef(null);
  if (!count) return null;

  const move = (delta) => setIndex((current) => (current + count + delta) % count);
  function onKeyDown(event) {
    if (count < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    move(delta);
    if (event.target.tagName === 'A') {
      requestAnimationFrame(() =>
        slides.current?.children[(index + count + delta) % count]?.focus({ preventScroll: true }),
      );
    }
  }

  function onTouchEnd(event) {
    const point = start.current;
    start.current = null;
    if (!point || count < 2) return;
    const dx = event.changedTouches[0].clientX - point.clientX;
    const dy = event.changedTouches[0].clientY - point.clientY;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    move(dx < 0 ? 1 : -1);
  }

  return (
    <div role="group" aria-label={name + ' · ' + t.latestContent} onKeyDown={onKeyDown}>
      <div
        ref={slides}
        className={social.slides}
        onTouchStart={(event) => {
          start.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchCancel={() => {
          start.current = null;
        }}
        onTouchEnd={onTouchEnd}
      >
        {posts.map((post, i) => {
          const title = (language === 'en' && post.titleEn?.trim()) || post.title.trim();
          const fallback = id === 'tiktok' ? t.videoTitle : t.postTitle;
          return (
            <a
              key={i}
              className={social.pick}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
            >
              {post.image?.startsWith('/uploads/') && (
                <img
                  src={post.image}
                  alt=""
                  decoding="async"
                  loading="lazy"
                  fetchPriority="low"
                  width={id === 'tiktok' ? 90 : 320}
                  height={id === 'tiktok' ? 160 : 180}
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
              )}
              <div>
                <small>{t.latestContent}</small>
                <h3>{URL.canParse(title) ? fallback : title}</h3>
                <span>
                  {id === 'tiktok' ? t.watch : t.readPost} <Icon name="external-link" size={15} />
                </span>
              </div>
            </a>
          );
        })}
      </div>
      {count > 1 && (
        <div className={social.navigation}>
          <span className={social.count} aria-live="polite" aria-atomic="true">
            0{index + 1} / 0{count}
          </span>
          <div className={social.dots}>
            {posts.map((post, i) => (
              <button
                key={i}
                type="button"
                aria-label={t.goToPost + ' ' + (i + 1)}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <div className={social.arrows}>
            <button type="button" aria-label={t.previousPost} onClick={() => move(-1)}>
              <Icon name="arrow-left" size={20} />
            </button>
            <button type="button" aria-label={t.nextPost} onClick={() => move(1)}>
              <Icon name="arrow-right" size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
