import { logo, siteName } from '../../config/site.js';
import { asset } from '../../utils/asset.js';
import layout from './Layout.module.css';

export default function BrandLink({ size, label }) {
  return (
    <a className={layout.brand} href="#home" aria-label={label}>
      <img src={asset(logo)} alt="" width={size} height={size} />
      <span>
        {siteName.toLowerCase()}
        <span className={layout.dot}>.</span>
      </span>
    </a>
  );
}
