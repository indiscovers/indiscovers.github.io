import { cx, asset } from '../utils.js';
import layout from '../Layout.module.css';
import footer from '../Footer.module.css';

export default function Footer({ t }) {
  return <footer className={cx(footer.footer, layout.wrap)}>
      <a className={layout.brand} href="#home"><img src={asset('logo.png')} alt="" width="26" height="26" /><span>indiscovers<span className={layout.dot}>.</span></span></a>
      <span>© {new Date().getFullYear()} Indiscovers</span>
      <a href="#home">{t.backTop} ↑</a>
    </footer>;
}
