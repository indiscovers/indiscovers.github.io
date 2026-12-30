import { useState } from 'react';
import XPostDialog from './XPostDialog.jsx';
import XPost from './XPost.jsx';
import PostLink from './PostLink.jsx';
import Carousel from '../../components/ui/Carousel/Carousel.jsx';
import Icon from '../../components/ui/Icon.jsx';
import ExternalLink from '../../components/ui/ExternalLink.jsx';
import { carousel } from '../../config/social.js';
import { visiblePosts } from './posts.js';
import social from './Social.module.css';

export default function SocialCard({ profile, language, t }) {
  const { id, name, handle, url } = profile;
  const [popup, setPopup] = useState(null);
  const labels = {
    group: t.latestContent,
    play: t.play,
    pause: t.pause,
    previous: t.previousPost,
    next: t.nextPost,
    goTo: t.goToPost,
  };

  function renderSlide(post, active, index) {
    const title = (language === 'en' && post.titleEn?.trim()) || post.title.trim();
    if (id === 'twitter' && post.embed) {
      return (
        <XPost
          key={post.embed.id + '-' + index}
          post={post}
          title={title}
          active={active}
          language={language}
          onPopup={setPopup}
        />
      );
    }
    return <PostLink key={index} platform={id} post={post} title={title} active={active} t={t} />;
  }

  return (
    <article className={social.card} data-platform={id}>
      <ExternalLink href={url} className={social.profile}>
        <span className={social.icon}>
          <Icon name={id === 'twitter' ? 'x' : 'tiktok'} size={24} />
        </span>
        <span className={social.platform}>
          <strong>{name}</strong>
          <small>{handle}</small>
        </span>
        <span className={social.visit}>
          {t.viewProfile}{' '}
          <span aria-hidden="true">
            <Icon name="external-link" size={16} />
          </span>
        </span>
      </ExternalLink>
      <Carousel
        name={name}
        labels={labels}
        settings={carousel}
        items={visiblePosts(profile)}
        renderSlide={renderSlide}
        suspended={Boolean(popup)}
      />
      {popup && <XPostDialog {...popup} language={language} close={() => setPopup(null)} />}
    </article>
  );
}
