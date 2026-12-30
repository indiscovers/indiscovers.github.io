import ExternalLink from '../../components/ui/ExternalLink.jsx';
import Icon from '../../components/ui/Icon.jsx';
import social from './Social.module.css';

export default function PostLink({ post, title, platform, active, t }) {
  const isVideo = platform === 'tiktok';
  const fallback = isVideo ? t.videoTitle : t.postTitle;
  return (
    <ExternalLink
      className={social.pick}
      href={post.url}
      aria-hidden={!active}
      tabIndex={active ? 0 : -1}
    >
      {post.image?.startsWith('/uploads/') && (
        <img
          src={
            import.meta.env.PROD && /\.png$/i.test(post.image) ? post.image + '.webp' : post.image
          }
          alt=""
          decoding="async"
          loading="lazy"
          fetchPriority="low"
          width={isVideo ? 90 : 320}
          height={isVideo ? 160 : 180}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      )}
      <div>
        <h3>{URL.canParse(title) ? fallback : title}</h3>
        <span>
          {isVideo ? t.watch : t.readPost} <Icon name="external-link" size={15} />
        </span>
      </div>
    </ExternalLink>
  );
}
