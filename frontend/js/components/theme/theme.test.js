const {
  createThemeSettingsComponent,
  applyTheme,
  applyFont,
  applyLayout,
  applyAllThemeSettings,
} = require("./theme");

describe("Theme Component", () => {
  beforeEach(() => {
    document.documentElement.setAttribute = jest.fn();
  });

  test("applyTheme sets data-theme attribute", () => {
    applyTheme("dark");
    expect(document.documentElement.setAttribute).toHaveBeenCalledWith(
      "data-theme",
      "dark"
    );
  });

  test("applyLayout sets data-layout attribute", () => {
    applyLayout("compact");
    expect(document.documentElement.setAttribute).toHaveBeenCalledWith(
      "data-layout",
      "compact"
    );
  });

  test("applyFont runs without error", () => {
    expect(() => applyFont("jakarta")).not.toThrow();
  });

  test("createThemeSettingsComponent returns form structure", () => {
    const component = createThemeSettingsComponent();
    expect(component.rows).toBeDefined();
    expect(component.rows[0].view).toBe("scrollview");
  });

  test("applyAllThemeSettings applies all settings", () => {
    const settings = {
      color_theme: "dark",
      font_family: "jakarta",
      layout_density: "compact",
    };
    applyAllThemeSettings(settings);
    expect(document.documentElement.setAttribute).toHaveBeenCalledTimes(2);
  });
});
