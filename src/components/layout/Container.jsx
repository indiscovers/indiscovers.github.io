import { cx } from '../../utils/cx.js';
import layout from './Layout.module.css';

export default function Container({ as: Element = 'div', className, ...props }) {
  return <Element className={cx(className, layout.wrap)} {...props} />;
}
