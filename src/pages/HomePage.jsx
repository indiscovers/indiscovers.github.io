import Hero from '../features/hero/Hero.jsx';
import About from '../features/about/About.jsx';
import Social from '../features/social/Social.jsx';
import Contact from '../features/contact/Contact.jsx';

export default function HomePage({ t, language }) {
  return (
    <main id="main" tabIndex={-1}>
      <Hero t={t} />
      <About t={t} />
      <Social t={t} language={language} />
      <Contact t={t} />
    </main>
  );
}
