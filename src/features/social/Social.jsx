import Icon from '../../components/ui/Icon.jsx';
import ExternalLink from '../../components/ui/ExternalLink.jsx';
import Carousel from './Carousel.jsx';
import tiktok from '../../content/tiktok.json';
import x from '../../content/x.json';
import { socialSection } from '../../config/navigation.js';
import { tiktokProfile, xProfile } from '../../config/social.js';
import Section from '../../components/layout/Section.jsx';
import layout from '../../components/layout/Layout.module.css';
import social from './Social.module.css';

const profiles = [
  { ...tiktokProfile, posts: tiktok.posts },
  { ...xProfile, posts: x.posts },
];

function Profile({ profile, language, t }) {
  const { id, name, handle, url } = profile;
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
      <Carousel profile={profile} language={language} t={t} />
    </article>
  );
}

export default function Social({ t, language }) {
  return (
    <Section id={socialSection.id} className={social.social} index={t.socialIndex} fullWidth>
      <div className={social.title}>
        <h2>
          {t.socialHeading}
          <span className={layout.dot}>.</span>
        </h2>
      </div>
      <div className={social.cards}>
        {profiles.map((profile) => (
          <Profile key={profile.id} profile={profile} language={language} t={t} />
        ))}
      </div>
    </Section>
  );
}
