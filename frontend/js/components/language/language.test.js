const {
  isMobileView,
  getLanguageOptions,
  createLanguageSelector,
} = require("./language");

describe("Language Component", () => {
  test("isMobileView returns true when window width <= 768", () => {
    Object.defineProperty(window, "innerWidth", { value: 768, writable: true });
    expect(isMobileView()).toBe(true);
  });

  test("isMobileView returns false when window width > 768", () => {
    Object.defineProperty(window, "innerWidth", {
      value: 1024,
      writable: true,
    });
    expect(isMobileView()).toBe(false);
  });

  test("getLanguageOptions returns abbreviated names on mobile", () => {
    Object.defineProperty(window, "innerWidth", { value: 400, writable: true });
    const options = getLanguageOptions();
    expect(options[0].value.length).toBeLessThanOrEqual(2);
  });

  test("getLanguageOptions returns full names on desktop", () => {
    Object.defineProperty(window, "innerWidth", {
      value: 1024,
      writable: true,
    });
    const options = getLanguageOptions();
    expect(options[0].value).toContain("English");
  });

  test("createLanguageSelector returns richselect config", () => {
    const selector = createLanguageSelector();
    expect(selector.view).toBe("richselect");
    expect(selector.id).toBe("language-selector");
  });
});
