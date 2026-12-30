import { cx } from '../../utils/cx.js';
import { aboutSection } from '../../config/navigation.js';
import { siteName } from '../../config/site.js';
import SectionHead from '../../components/layout/SectionHead.jsx';
import layout from '../../components/layout/Layout.module.css';
import section from '../../components/layout/Section.module.css';

export default function About({ t }) {
  return (
    <section id={aboutSection.id} className={cx(section.about, layout.wrap)} data-reveal>
      <SectionHead>{t.aboutIndex}</SectionHead>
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
    </section>
  );
}
