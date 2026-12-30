import { translations } from '../i18n/translations.js';
import usePreferences from '../hooks/usePreferences.js';
import useReveal from '../hooks/useReveal.js';
import Header from '../components/layout/Header.jsx';
import HomePage from '../pages/HomePage.jsx';
import Footer from '../components/layout/Footer.jsx';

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
      <HomePage t={t} language={preferences.language} />
      <Footer t={t} />
    </div>
  );
}
