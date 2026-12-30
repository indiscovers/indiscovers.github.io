import Icon from '../ui/Icon.jsx';
import { cx } from '../../utils/cx.js';
import { asset } from '../../utils/asset.js';
import { iconsUrl, licenseUrl, logo, siteName } from '../../config/site.js';
import layout from './Layout.module.css';
import footer from './Footer.module.css';

export default function Footer({ t }) {
  return (
    <footer className={cx(footer.footer, layout.wrap)}>
      <a className={layout.brand} href="#home">
        <img src={asset(logo)} alt="" width="26" height="26" />
        <span>
          {siteName.toLowerCase()}
          <span className={layout.dot}>.</span>
        </span>
      </a>
      <div className={footer.credits}>
        © {new Date().getFullYear()}
        {` ${siteName}`}
        <small>
          Icons by HackerNoon · <a href={iconsUrl}>Pixel Icon Library</a> ·{' '}
          <a href={licenseUrl}>CC BY 4.0</a> · {t.iconChanges}
        </small>
      </div>
      <a href="#home">
        {t.backTop} <Icon name="arrow-up" size={16} />
      </a>
    </footer>
  );
}
