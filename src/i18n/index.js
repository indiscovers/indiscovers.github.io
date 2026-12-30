import { jobTitle } from '../config/site.js';
import { id } from './id.js';
import { en } from './en.js';

const shared = {
  heroRole: jobTitle.toUpperCase(),
  mediaKit: 'Media Kit',
  email: 'Email',
  iconCredit: 'Icons by HackerNoon',
  iconLibrary: 'Pixel Icon Library',
  iconLicense: 'CC BY 4.0',
};

export const translations = {
  id: { ...shared, ...id },
  en: { ...shared, ...en },
};
