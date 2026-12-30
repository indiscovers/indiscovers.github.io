import SocialCard from './SocialCard.jsx';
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
          <SocialCard key={profile.id} profile={profile} language={language} t={t} />
        ))}
      </div>
    </Section>
  );
}
