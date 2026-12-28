import { useEffect, useState } from 'react';
import { translations } from '../translations.js';

const readPreference = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const savePreference = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {}
};

export default function usePreferences() {
  const [language, setLanguage] = useState(() =>
    readPreference('indiscovers-language') === 'en' ? 'en' : 'id',
  );
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]').content = translations[language].description;
    savePreference('indiscovers-language', language);
  }, [language]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#101e2b' : '#f1efe8');
    savePreference('indiscovers-theme', theme);
  }, [theme]);
  return { language, setLanguage, theme, setTheme };
}
