import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { logo } from '../../config/site.js';
import { xOrigin, xTimeoutMs, xWidgetUrl } from '../../config/social.js';
import { asset } from '../../utils/asset.js';
import Icon from '../../components/ui/Icon.jsx';
import styles from './XPost.module.css';

export function PostDialog({ post, title, language, close }) {
  const dialog = useRef(null);
  const frame = useRef(null);
  const [height, setHeight] = useState(null);
  const en = language === 'en';
  const theme = document.documentElement.dataset.theme;
  const params = new URLSearchParams({
    id: post.embed.id,
    theme,
    lang: language,
    dnt: 'true',
    conversation: 'none',
    embedId: 'indiscovers',
  });
  useEffect(() => {
    dialog.current.showModal();
    function receive(event) {
      if (event.origin !== xOrigin || event.source !== frame.current?.contentWindow) return;
      // Accept only dimension updates from the currently displayed X frame.
      const message = event.data?.['twttr.embed'];
      if (message?.method !== 'twttr.private.resize') return;
      const size = message.params?.[0]?.height;
      if (!Number.isInteger(size) || size < 0 || size > 10000) return;
      clearTimeout(timer);
      setHeight(size);
    }
    const timer = setTimeout(() => setHeight(0), xTimeoutMs);
    window.addEventListener('message', receive);
    return () => {
      window.removeEventListener('message', receive);
      clearTimeout(timer);
    };
  }, []);

  return createPortal(
    <dialog
      className={styles.postWindow}
      aria-labelledby="postTitle"
      ref={dialog}
      onClose={close}
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className={styles.postShell}>
        <div className={styles.postBar}>
          <Icon name="x" size={21} />
          <strong id="postTitle" title={title}>
            {title}
          </strong>
          <span className={styles.postLines} />
          <a href={post.url} target="_blank" rel="noopener noreferrer">
            {en ? 'Open X' : 'Buka X'} ↗
          </a>
          <button
            type="button"
            aria-label={en ? 'Close' : 'Tutup'}
            onClick={() => dialog.current.close()}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 3L15 15M3 15L15 3" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </button>
        </div>
        <div className={styles.postScroll} tabIndex={0} aria-label={en ? 'Post' : 'Isi postingan'}>
          {!height && (
            <div className={styles.postWait} role="status">
              <img width="56" height="56" src={asset(logo)} alt="" />
              {height === null ? (
                en ? (
                  'Loading post…'
                ) : (
                  'Memuat postingan…'
                )
              ) : (
                <>
                  {en ? 'Could not load this post.' : 'Postingan belum bisa dimuat.'}
                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    {en ? 'Read on X' : 'Baca di X'} ↗
                  </a>
                </>
              )}
            </div>
          )}
          {height !== 0 && (
            <iframe
              ref={frame}
              title={title}
              className={styles.postWidget}
              referrerPolicy="no-referrer"
              src={xWidgetUrl + '?' + params}
              height={height ?? 1}
            />
          )}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}

export default function XPost({ post, title, language, active, onPopup }) {
  const en = language === 'en';
  return (
    <div className={styles.xp} aria-hidden={!active} inert={!active}>
      <h3>{title}</h3>
      <p>{post.embed.excerpt}</p>
      <div className={styles.xpActions}>
        <button type="button" aria-haspopup="dialog" onClick={() => onPopup({ post, title })}>
          {en ? 'View post' : 'Lihat postingan'} <span aria-hidden="true">⛶</span>
        </button>
        <a href={post.url} target="_blank" rel="noopener noreferrer">
          {en ? 'Open X' : 'Buka X'} ↗
        </a>
      </div>
    </div>
  );
}
