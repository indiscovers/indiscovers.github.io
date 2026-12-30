import descriptions from '../content/descriptions.json';
import Hero from '../features/hero/Hero.jsx';
import About from '../features/about/About.jsx';
import Social from '../features/social/Social.jsx';
import Contact from '../features/contact/Contact.jsx';

export default function HomePage({ t, language }) {
  const { intro, aboutText, contactText } = descriptions[language];
  return (
    <main id="main" tabIndex={-1}>
      <Hero t={t} intro={intro} />
      <About t={t} text={aboutText} />
      <Social t={t} language={language} />
      <Contact t={t} text={contactText} />
    </main>
  );
}
