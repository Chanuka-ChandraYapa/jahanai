function createThemeSettingsComponent() {
  return {
    rows: [
      {
        view: "scrollview",
        scroll: "y",
        body: {
          view: "form",
          id: "theme-form",
          css: "theme-form",
          paddingX: 50,
          elementsConfig: {
            labelPosition: "top",
          },
          elements: [
            {
              template: t(ThemeData.labels.colorTheme),
              type: "section",
            },
            {
              view: "radio",
              name: "colorTheme",
              label: t(ThemeData.labels.colorTheme),
              value: "light",
              options: tOptions(ThemeData.themeOptions),
              ariaLabel: t(ThemeData.labels.colorTheme),
              on: {
                onChange: function (newValue) {
                  applyTheme(newValue);
                },
              },
            },
            {
              template: t(ThemeData.labels.fontFamily),
              type: "section",
            },
            {
              view: "combo",
              name: "fontFamily",
              label: t(ThemeData.labels.fontFamily),
              value: "jakarta",
              options: tOptions(ThemeData.fontOptions),
              ariaLabel: t(ThemeData.labels.fontFamily),
              on: {
                onChange: function (newValue) {
                  applyFont(newValue);
                },
              },
            },
            {
              template: t(ThemeData.labels.layout),
              type: "section",
            },
            {
              view: "radio",
              name: "layoutDensity",
              label: t(ThemeData.labels.layout),
              value: "comfortable",
              options: tOptions(ThemeData.layoutOptions),
              ariaLabel: t(ThemeData.labels.layout),
              on: {
                onChange: function (newValue) {
                  applyLayout(newValue);
                },
              },
            },
            {
              template: t(ThemeData.labels.sidebar),
              type: "section",
            },
            {
              view: "switch",
              name: "sidebarCollapsed",
              label: t(ThemeData.labels.collapseSidebar),
              value: 0,
              ariaLabel: t(ThemeData.labels.collapseSidebar),
            },
            {
              margin: 20,
              cols: [
                {},
                btn({
                  label: t(ThemeData.labels.reset),
                  type: "outlined",
                  width: 100,
                  click: function () {
                    const form = $$("theme-form");
                    if (form) {
                      form.clear();
                      loadThemeData();
                    }
                  },
                }),
                btn({
                  label: t(ThemeData.labels.save),
                  width: 140,
                  click: saveThemeSettings,
                }),
              ],
            },
          ],
        },
      },
    ],
  };
}

// Keep for backward compatibility
const ThemeSettingsComponent = createThemeSettingsComponent();

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

function applyFont(fontId) {
  const fontFamily =
    ThemeData.fontFamilies[fontId] || ThemeData.fontFamilies.jakarta;
  document.documentElement.style.setProperty("--app-font", fontFamily);
  document.body.style.fontFamily = fontFamily;
}

function applyLayout(density) {
  document.documentElement.setAttribute("data-layout", density);
}

function applyAllThemeSettings(settings) {
  if (settings.color_theme) {
    applyTheme(settings.color_theme);
  }
  if (settings.font_family) {
    applyFont(settings.font_family);
  }
  if (settings.layout_density) {
    applyLayout(settings.layout_density);
  }
}

async function loadThemeData() {
  const form = $$("theme-form");
  if (!form) return;

  try {
    const settings = await ApiService.getThemeSettings();

    applyAllThemeSettings(settings);

    form.setValues({
      colorTheme: settings.color_theme || "light",
      fontFamily: settings.font_family || "jakarta",
      layoutDensity: settings.layout_density || "comfortable",
      sidebarCollapsed: settings.sidebar_collapsed ? 1 : 0,
    });
  } catch (error) {
    console.error("Error loading theme data:", error);
    webix.message({
      type: "error",
      text: t(ThemeData.messages.loadError),
    });
  }
}

async function saveThemeSettings() {
  const form = $$("theme-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: t(ThemeData.messages.formError),
    });
    return;
  }

  const values = form.getValues();

  try {
    const updateData = {
      color_theme: values.colorTheme,
      font_family: values.fontFamily,
      layout_density: values.layoutDensity,
      sidebar_collapsed: !!values.sidebarCollapsed,
    };

    await ApiService.updateThemeSettings(updateData);

    webix.message({
      type: "success",
      text: t(ThemeData.messages.saveSuccess),
    });
  } catch (error) {
    console.error("Error saving theme data:", error);
    const message = error.detail || t(ThemeData.messages.saveError);
    webix.message({
      type: "error",
      text: message,
    });
  }
}

async function initializeTheme() {
  try {
    const settings = await ApiService.getThemeSettings();
    applyAllThemeSettings(settings);
  } catch (error) {
    console.log("Using default theme settings");
  }
}

if (typeof module !== "undefined")
  module.exports = {
    createThemeSettingsComponent,
    applyTheme,
    applyFont,
    applyLayout,
    applyAllThemeSettings,
  };
