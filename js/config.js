/* Aeternis Energy Capital — central site configuration.
   Edit this file to change project status, contact details and languages.
   Nothing else in the site hard-codes these values. */
window.AETC_CONFIG = {
  /* "preview" shows the demonstration banner and the demo request form; "production" hides both. */
  mode: "production",
  siteUrl: "https://aetc.tech",
  brand: { name: "Aeternis Energy Capital", short: "AETC", cn: "恒能资本" },

  /* Project status. One of: coming_soon | proposed | development | construction | operating.
     Change it only with documentary evidence cleared for disclosure. */
  projects: {
    "texas-power": { status: "coming_soon", lastUpdated: "2026-12" }
  },

  /* Contact. Leave a value null until it is confirmed and authorised for publication.
     whatsapp: international format without spaces, e.g. "+85212345678".
     The wa.me link is generated from this one value. */
  contact: {
    whatsapp: "+66811100566",
    email: null,
    office: "Unit A, 5th Floor, Po Wah Commercial Center, 226 Hennessy Road, Wan Chai, Hong Kong"
  },

  /* Languages. The first entry is the default. */
  defaultLang: "en",
  languages: [
    { code: "en",    native: "English" },
    { code: "zh-CN", native: "简体中文" },
    { code: "zh-TW", native: "繁體中文" },
    { code: "ar",    native: "العربية", dir: "rtl" },
    { code: "fr",    native: "Français" },
    { code: "ja",    native: "日本語" },
    { code: "ko",    native: "한국어" },
    { code: "th",    native: "ไทย" },
    { code: "vi",    native: "Tiếng Việt" },
    { code: "id",    native: "Bahasa Indonesia" },
    { code: "ms",    native: "Bahasa Melayu" }
  ]
};
