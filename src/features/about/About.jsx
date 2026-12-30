import { aboutSection } from '../../config/navigation.js';
import { siteName } from '../../config/site.js';
import Section from '../../components/layout/Section.jsx';
import layout from '../../components/layout/Layout.module.css';
import section from '../../components/layout/Section.module.css';

export default function About({ t }) {
  return (
    <Section id={aboutSection.id} className={section.about} index={t.aboutIndex}>
      <div className={section.aboutGrid}>
        <h2>
          {t.aboutHeading}
          <br />
          {siteName}
          <span className={layout.dot}>.</span>
        </h2>
        <div className={section.dialog}>
          <p>{t.aboutText}</p>
          <span aria-hidden="true">▼</span>
        </div>
      </div>
    </Section>
  );
}
