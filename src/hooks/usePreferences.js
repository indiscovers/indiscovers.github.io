import { useEffect, useState } from 'react';
import { translations } from '../i18n/translations.js';
import { defaultLanguage, languages, storageKeys, themeColors } from '../config/site.js';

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
  const [language, setLanguage] = useState(() => {
    const saved = readPreference(storageKeys.language);
    return Object.hasOwn(languages, saved) ? saved : defaultLanguage;
  });
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  useEffect(() => {
    document.documentElement.lang = language;
    document.querySelector('meta[name="description"]').content = translations[language].description;
    savePreference(storageKeys.language, language);
  }, [language]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme]);
    savePreference(storageKeys.theme, theme);
  }, [theme]);
  return { language, setLanguage, theme, setTheme };
}
