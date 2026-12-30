import ExternalLink from '../../components/ui/ExternalLink.jsx';
import styles from './XPost.module.css';

export default function XPost({ post, title, t, active, onPopup }) {
  return (
    <div className={styles.xp} aria-hidden={!active} inert={!active}>
      <h3>{title}</h3>
      <p>{post.embed.excerpt}</p>
      <div className={styles.xpActions}>
        <button type="button" aria-haspopup="dialog" onClick={() => onPopup({ post, title })}>
          {t.viewPost} <span aria-hidden="true">⛶</span>
        </button>
        <ExternalLink href={post.url}>{t.openX} ↗</ExternalLink>
      </div>
    </div>
  );
}
