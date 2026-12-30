import usePreferences from '../hooks/usePreferences.js';
import useReveal from '../hooks/useReveal.js';
import Header from '../components/layout/Header.jsx';
import HomePage from '../pages/HomePage.jsx';
import Footer from '../components/layout/Footer.jsx';

export default function App() {
  const preferences = usePreferences();
  const { t, language } = preferences;
  useReveal();
  return (
    <div id="home">
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Header {...preferences} />
      <HomePage t={t} language={language} />
      <Footer t={t} />
    </div>
  );
}
