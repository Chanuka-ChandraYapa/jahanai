const I18nService = {
  currentLocale: "en",
  supportedLocales: ["en", "si", "ta"],

  localeNames: {
    en: "English",
    si: "සිංහල",
    ta: "தமிழ்",
  },

  t(translatable, locale = null) {
    const lang = locale || this.currentLocale;
    if (typeof translatable === "object" && translatable !== null) {
      return translatable[lang] || translatable.en || "";
    }
    return translatable || "";
  },

  translateOptions(options, locale = null) {
    const lang = locale || this.currentLocale;
    return options.map((opt) => ({
      id: opt.id,
      value:
        typeof opt.value === "object"
          ? opt.value[lang] || opt.value.en
          : opt.value,
      icon: opt.icon,
    }));
  },

  setLocale(locale) {
    if (this.supportedLocales.includes(locale)) {
      this.currentLocale = locale;
      localStorage.setItem("app_locale", locale);
      document.documentElement.lang = locale;
      return true;
    }
    return false;
  },

  getLocale() {
    return this.currentLocale;
  },

  init() {
    const saved = localStorage.getItem("app_locale");
    if (saved && this.supportedLocales.includes(saved)) {
      this.currentLocale = saved;
    }
    document.documentElement.lang = this.currentLocale;
  },
};

function t(translatable, locale = null) {
  return I18nService.t(translatable, locale);
}

function tOptions(options, locale = null) {
  return I18nService.translateOptions(options, locale);
}

// Initialize on load
I18nService.init();
