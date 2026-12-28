import { cx } from '../utils.js';
import SectionHead from './SectionHead.jsx';
import layout from '../Layout.module.css';
import section from '../Section.module.css';

export default function About({ t }) {
  return (
    <section id="about" className={cx(section.about, layout.wrap)} data-reveal>
      <SectionHead>{t.aboutIndex}</SectionHead>
      <div className={section.aboutGrid}>
        <h2>
          {t.aboutHeading}
          <br />
          Indiscovers<span className={layout.dot}>.</span>
        </h2>
        <div className={section.dialog}>
          <p>{t.aboutText}</p>
          <span aria-hidden="true">▼</span>
        </div>
      </div>
    </section>
  );
}
