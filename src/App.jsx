import { translations } from './translations.js';
import usePreferences from './hooks/usePreferences.js';
import useReveal from './hooks/useReveal.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Social from './components/Social.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const preferences = usePreferences();
  const t = translations[preferences.language];
  useReveal();
  return (
    <div id="home">
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header t={t} {...preferences} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} />
        <About t={t} />
        <Social t={t} language={preferences.language} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
