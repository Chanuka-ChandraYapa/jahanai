function isMobileView() {
  return window.innerWidth <= 768;
}

function getLanguageOptions() {
  const mobile = isMobileView();
  return LanguageData.languages.map((lang) => ({
    id: lang.id,
    value: mobile
      ? lang.nativeName.slice(0, 2)
      : `${lang.flag} ${lang.nativeName}`,
  }));
}

function createLanguageSelector(config = {}) {
  const mobile = isMobileView();
  const defaultConfig = {
    view: "richselect",
    id: "language-selector",
    width: mobile ? 50 : 110,
    value: I18nService.currentLocale,
    css: "language-selector",
    ariaLabel: "Select language",
    options: getLanguageOptions(),
    on: {
      onChange: function (newLang, oldLang) {
        if (newLang !== oldLang) {
          I18nService.setLocale(newLang);
          refreshAppUI();
        }
      },
    },
  };

  return { ...defaultConfig, ...config };
}

function updateLanguageSelectorResponsive() {
  const selector = $$("language-selector");
  if (!selector) return;

  const mobile = isMobileView();
  selector.define("width", mobile ? 50 : 110);
  selector.define("options", getLanguageOptions());
  selector.resize();
  selector.refresh();
}

window.addEventListener("resize", updateLanguageSelectorResponsive);

function refreshAppUI() {
  if (ApiService.isAuthenticated()) {
    showMainApp();
  } else {
    showLoginPage();
  }
}

if (typeof module !== "undefined")
  module.exports = { isMobileView, getLanguageOptions, createLanguageSelector };
