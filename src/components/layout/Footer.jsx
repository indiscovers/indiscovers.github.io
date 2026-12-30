import Icon from '../ui/Icon.jsx';
import { iconsUrl, licenseUrl, siteName } from '../../config/site.js';
import BrandLink from './BrandLink.jsx';
import Container from './Container.jsx';
import footer from './Footer.module.css';

export default function Footer({ t }) {
  return (
    <Container as="footer" className={footer.footer}>
      <BrandLink size={26} />
      <div className={footer.credits}>
        © {new Date().getFullYear()}
        {` ${siteName}`}
        <small>
          {`${t.iconCredit} · `}
          <a href={iconsUrl}>{t.iconLibrary}</a>
          {' ·'} <a href={licenseUrl}>{t.iconLicense}</a>
          {' · '}
          {t.iconChanges}
        </small>
      </div>
      <a href="#home">
        {t.backTop} <Icon name="arrow-up" size={16} />
      </a>
    </Container>
  );
}
