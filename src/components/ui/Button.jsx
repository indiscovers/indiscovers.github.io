import { cx } from '../../utils/cx.js';
import ExternalLink from './ExternalLink.jsx';
import Icon from './Icon.jsx';

export function Button({ href, external, variant = 'primary', loading, disabled, ...props }) {
  const className = cx('pixelLink', variant === 'primary' && 'solid');
  if (href != null) {
    const Link = external ? ExternalLink : 'a';
    return <Link href={href} className={className} {...props} />;
  }
  return <button type="button" className={className} disabled={loading || disabled} {...props} />;
}

export function IconButton({ label, icon, ...props }) {
  return (
    <button type="button" aria-label={label} {...props}>
      <Icon name={icon} size={20} />
    </button>
  );
}
