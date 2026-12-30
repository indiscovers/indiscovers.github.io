import XPost, { PostDialog } from './XPost.jsx';
import { useRef, useState } from 'react';
import useAutoplay from './useAutoplay.js';
import { carousel } from '../../config/social.js';
import Icon from '../../components/ui/Icon.jsx';
import social from './Social.module.css';

function visiblePosts({ posts, hosts }) {
  return posts
    .filter((post) => {
      if (!post.visible || !post.title?.trim() || !URL.canParse(post.url)) return false;
      const link = new URL(post.url);
      return link.protocol === 'https:' && hosts.includes(link.hostname);
    })
    .slice(0, carousel.maxPosts);
}

export default function Carousel({ profile, language, t }) {
  const { id, name } = profile;
  const posts = visiblePosts(profile);
  const count = posts.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const slides = useRef(null);
  const start = useRef(null);
  const hasMultiplePosts = count > 1;
  const [popup, setPopup] = useState(null);
  const [reading, setReading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useAutoplay(
    slides,
    hasMultiplePosts,
    index,
    reading || focused || Boolean(popup),
    () => move(1),
  );
  const playbackLabel = paused ? t.play : t.pause;
  if (!count) return null;

  function move(delta) {
    if (!delta) return;
    setDirection(Math.sign(delta));
    setIndex((current) => (current + count + delta) % count);
  }
  function onKeyDown(event) {
    if (!hasMultiplePosts || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    move(delta);
    if (slides.current.contains(event.target)) {
      requestAnimationFrame(() => {
        const next = slides.current?.children[(index + count + delta) % count];
        (next?.querySelector('button') || next)?.focus({ preventScroll: true });
      });
    }
  }

  function onTouchEnd(event) {
    setReading(false);
    const point = start.current;
    start.current = null;
    if (!point || !hasMultiplePosts) return;
    const dx = event.changedTouches[0].clientX - point.clientX;
    const dy = event.changedTouches[0].clientY - point.clientY;
    if (Math.abs(dx) < carousel.swipeDistance || Math.abs(dx) < Math.abs(dy) * carousel.swipeRatio)
      return;
    move(dx < 0 ? 1 : -1);
  }

  return (
    <div role="group" aria-label={name + ' · ' + t.latestContent} onKeyDown={onKeyDown}>
      <div
        ref={slides}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setReading(true);
        }}
        onPointerLeave={() => setReading(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        data-direction={direction}
        className={social.slides}
        onTouchStart={(event) => {
          setReading(true);
          start.current = event.touches.length === 1 ? event.touches[0] : null;
        }}
        onTouchCancel={() => {
          setReading(false);
          start.current = null;
        }}
        onTouchEnd={onTouchEnd}
      >
        {posts.map((post, i) => {
          const title = (language === 'en' && post.titleEn?.trim()) || post.title.trim();
          if (id === 'twitter' && post.embed) {
            return (
              <XPost
                key={post.embed.id + '-' + i}
                post={post}
                title={title}
                active={i === index}
                language={language}
                onPopup={setPopup}
              />
            );
          }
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
                  src={
                    import.meta.env.PROD && /\.png$/i.test(post.image)
                      ? post.image + '.webp'
                      : post.image
                  }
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
                <h3>{URL.canParse(title) ? fallback : title}</h3>
                <span>
                  {id === 'tiktok' ? t.watch : t.readPost} <Icon name="external-link" size={15} />
                </span>
              </div>
            </a>
          );
        })}
      </div>
      {popup && <PostDialog {...popup} language={language} close={() => setPopup(null)} />}
      {hasMultiplePosts && (
        <div className={social.navigation}>
          <button
            type="button"
            className={social.playback}
            title={playbackLabel}
            aria-label={playbackLabel + ' · ' + name}
            onClick={() => setPaused((value) => !value)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
              <path d={paused ? 'M4 2v14L16 9Z' : 'M3 2h4v14H3zM11 2h4v14h-4z'} />
            </svg>
          </button>

          <div className={social.dots}>
            {posts.map((post, i) => (
              <button
                key={i}
                type="button"
                aria-label={t.goToPost + ' ' + (i + 1)}
                aria-current={i === index ? 'true' : undefined}
                onClick={() => move(i - index)}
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
