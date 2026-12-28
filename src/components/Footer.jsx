import Icon from './Icon.jsx';
import { cx, asset } from '../utils.js';
import layout from '../Layout.module.css';
import footer from '../Footer.module.css';

export default function Footer({ t }) {
  return (
    <footer className={cx(footer.footer, layout.wrap)}>
      <a className={layout.brand} href="#home">
        <img src={asset('logo.png')} alt="" width="26" height="26" />
        <span>
          indiscovers<span className={layout.dot}>.</span>
        </span>
      </a>
      <div className={footer.credits}>
        © {new Date().getFullYear()} Indiscovers
        <small>
          Icons by HackerNoon · <a href="https://pixeliconlibrary.com/">Pixel Icon Library</a> ·{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · {t.iconChanges}
        </small>
      </div>
      <a href="#home">
        {t.backTop} <Icon name="arrow-up" size={16} />
      </a>
    </footer>
  );
}
