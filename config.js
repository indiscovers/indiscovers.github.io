// Language preference and page translations.
const translations = {
  "id": {
    "description": "Indiscovers adalah ruang untuk mengenal game menarik dan mengikuti informasi seputar dunia gaming.",
    "homeLabel": "Indiscovers, beranda",
    "navLabel": "Navigasi utama",
    "languageLabel": "Pilihan bahasa",
    "themeLabel": "Mode gelap",
    "latestIndex": "03 / KONTEN",
    "latestHeading": "Konten Terbaru.",
    "latestText": "Lihat pilihan unggahan terbaru Indiscovers di TikTok.",
    "latestProfile": "Buka profil TikTok",
    "contactNav": "Kontak",
    "contactIndex": "04 / KONTAK",
    "contactHeading": "Hubungi Indiscovers.",
    "contactText": "Punya pertanyaan atau ingin bekerja sama? Kirim email ke Indiscovers.",
    "aboutNav": "Tentang",
    "socialNav": "Media Sosial",
    "follow": "Ikuti",
    "heroLine1": "Temukan game",
    "heroLine2": "indie ",
    "heroAccent": "seru.",
    "intro": "Halo, aku Indiscovers! Aku senang mengenalkan game indie maupun game lain yang menarik, serta berbagi informasi seru tentang game tersebut.",
    "followBrand": "Ikuti Indiscovers",
    "meet": "Kenalan dulu",
    "artAlt": "Ilustrasi pixel art dunia game indie dengan pegunungan, hutan, dan pondok saat matahari terbenam",
    "worldPreview": "PRATINJAU DUNIA",
    "indieWorlds": "DUNIA INDIE",
    "aboutIndex": "01 / TENTANG",
    "aboutHeading": "Kenalan dengan",
    "aboutText": "Indiscovers adalah ruangku untuk berbagi hal-hal menarik seputar game. Aku senang mengenalkan game indie, membahas game lain yang menurutku menarik, dan sesekali berbagi kabar atau informasi seru dari dunia gaming.",
    "socialIndex": "02 / MEDIA SOSIAL",
    "socialHeading": "Temukan aku di sini",
    "socialText": "Ikuti akun media sosial Indiscovers.",
    "tiktok": "Kunjungi profil TikTok",
    "twitter": "Kunjungi profil di X",
    "backTop": "Kembali ke atas"
  },
  "en": {
    "description": "Indiscovers is a space to discover interesting games and keep up with news from the world of gaming.",
    "homeLabel": "Indiscovers, home",
    "navLabel": "Main navigation",
    "languageLabel": "Language selection",
    "themeLabel": "Dark mode",
    "latestIndex": "03 / CONTENT",
    "latestHeading": "Latest Content.",
    "latestText": "Explore a selection of Indiscovers' latest TikTok posts.",
    "latestProfile": "Open TikTok profile",
    "contactNav": "Contact",
    "contactIndex": "04 / CONTACT",
    "contactHeading": "Contact Indiscovers.",
    "contactText": "Have a question or interested in collaborating? Send Indiscovers an email.",
    "aboutNav": "About",
    "socialNav": "Social Media",
    "follow": "Follow",
    "heroLine1": "Discover great",
    "heroLine2": "indie ",
    "heroAccent": "games.",
    "intro": "Hi, I'm Indiscovers! I love introducing indie games and other games I find interesting, and sharing fun information about them.",
    "followBrand": "Follow Indiscovers",
    "meet": "Learn more",
    "artAlt": "Pixel art illustration of an indie game world with mountains, forests, and a cabin at sunset",
    "worldPreview": "WORLD PREVIEW",
    "indieWorlds": "INDIE WORLDS",
    "aboutIndex": "01 / ABOUT",
    "aboutHeading": "Meet",
    "aboutText": "Indiscovers is my space to share interesting things about games. I enjoy introducing indie games, discussing other games I find interesting, and occasionally sharing news and fun information from the gaming world.",
    "socialIndex": "02 / SOCIAL MEDIA",
    "socialHeading": "Find me here",
    "socialText": "Follow Indiscovers on social media.",
    "tiktok": "Visit the TikTok profile",
    "twitter": "Visit the profile on X",
    "backTop": "Back to top"
  }
};

function setLanguage(lang) {
  if (!Object.prototype.hasOwnProperty.call(translations, lang)) lang = "id";
  const strings = translations[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = strings[el.dataset.i18n];
  });
  for (const [suffix, attr] of [["aria", "aria-label"], ["alt", "alt"], ["content", "content"], ["title", "title"]]) {
    document.querySelectorAll("[data-i18n-" + suffix + "]").forEach(el => {
      const key = el.getAttribute("data-i18n-" + suffix);
      el.setAttribute(attr, strings[key]);
    });
  }
  document.querySelectorAll(".language-switch button[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  });
  try { localStorage.setItem("indiscovers-language", lang); } catch (_) {}
}

let preferredLanguage = "id";
try { preferredLanguage = localStorage.getItem("indiscovers-language") || "id"; } catch (_) {}
document.querySelectorAll(".language-switch button[data-lang]").forEach(button => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});
setLanguage(preferredLanguage);
document.getElementById("year").textContent = new Date().getFullYear();

const themeButton = document.querySelector(".theme-toggle");
const themeMedia = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
let savedTheme;
try { savedTheme = localStorage.getItem("indiscovers-theme"); } catch (_) {}
if (savedTheme !== "dark" && savedTheme !== "light") savedTheme = null;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#101e2b" : "#f1efe8");
  if (themeButton) themeButton.setAttribute("aria-pressed", String(dark));
}

applyTheme(savedTheme || (themeMedia && themeMedia.matches ? "dark" : "light"));
if (themeButton) {
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    savedTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("indiscovers-theme", savedTheme); } catch (_) {}
    applyTheme(savedTheme);
  });
}
if (themeMedia && themeMedia.addEventListener) {
  themeMedia.addEventListener("change", event => {
    if (!savedTheme) applyTheme(event.matches ? "dark" : "light");
  });
}
window.addEventListener("storage", event => {
  if (event.key !== "indiscovers-theme") return;
  savedTheme = event.newValue === "dark" || event.newValue === "light" ? event.newValue : null;
  applyTheme(savedTheme || (themeMedia && themeMedia.matches ? "dark" : "light"));
});
