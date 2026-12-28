import { useRef } from 'react';
import { cx, asset } from '../utils.js';
import layout from '../Layout.module.css';
import hero from '../Hero.module.css';

function InteractiveArt({ alt }) {
  const ref = useRef(null);
  const move = event => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 7;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
    ref.current?.style.setProperty('--shift-x', `${x}px`);
    ref.current?.style.setProperty('--shift-y', `${y}px`);
    ref.current?.classList.add(hero.moving);
  };
  const reset = () => {
    ref.current?.style.setProperty('--shift-x', '0px');
    ref.current?.style.setProperty('--shift-y', '0px');
    ref.current?.classList.remove(hero.moving);
  };
  return <div className={hero.art} ref={ref} onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset}>
    <img className={hero.landscape} src={asset('platformer.png')} alt={alt} width="1280" height="1280" />
  </div>;
}

export default function Hero({ t }) {
  return <section className={cx(hero.hero, layout.wrap)} aria-labelledby="hero-title">
    <div className={hero.copy}>
      <div className={hero.eyebrow}><span className={hero.statusDot}></span> GAME CONTENT CREATOR</div>
      <h1 id="hero-title" className={hero.title}><span>{t.heroLine1}</span><br /><span>{t.heroLine2}</span><em>{t.heroAccent}</em></h1>
      <p>{t.intro}</p>
      <div className={hero.actions}>
        <a className={hero.primary} href="#social">{t.followBrand} <span aria-hidden="true">↗</span></a>
        <a className={hero.textLink} href="#about">{t.meet} <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <InteractiveArt alt={t.artAlt} />
  </section>;
}
