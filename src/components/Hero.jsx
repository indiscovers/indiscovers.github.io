import Icon from './Icon.jsx';
import { useRef } from 'react';
import { asset } from '../utils.js';
import layout from '../Layout.module.css';
import hero from '../Hero.module.css';

function InteractiveArt({ alt }) {
  const ref = useRef(null);
  const move = (event) => {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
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
  return (
    <div
      className={hero.art}
      ref={ref}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <img
        fetchPriority="high"
        className={hero.landscape}
        src={asset('platformer.png')}
        alt={alt}
        width="1280"
        height="1280"
      />
    </div>
  );
}

export default function Hero({ t }) {
  const mediaKit = asset('Indiscovers-Media-Kit.pdf');
  return (
    <div className={layout.wrap}>
      <section className={hero.hero} aria-labelledby="hero-title">
        <div className={hero.copy}>
          <div className={hero.eyebrow}>
            <img
              src={asset('hearts.svg')}
              width="46"
              height="14"
              style={{ height: 'auto' }}
              alt=""
            />
            GAME CONTENT CREATOR
          </div>
          <h1 id="hero-title">
            {t.heroLine1}
            <br />
            {t.heroLine2}
            <em>{t.heroAccent}</em>
          </h1>
          <p>{t.intro}</p>
          <div className={hero.actions}>
            <a className="pixelLink solid" href="#social">
              {t.followBrand} <Icon name="heart" size={18} />
            </a>
            <a
              className="pixelLink"
              href={mediaKit}
              target="_blank"
              rel="noopener noreferrer"
              title={t.openKit}
            >
              {t.mediaKit} <Icon name="external-link" size={18} />
            </a>
          </div>
        </div>
        <InteractiveArt alt={t.artAlt} />
      </section>
    </div>
  );
}
