const ThemeSettingsComponent = {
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
            template: "Color Theme",
            type: "section",
          },
          {
            view: "radio",
            name: "colorTheme",
            label: "Select Theme",
            value: "light",
            options: ThemeData.themeOptions,
            on: {
              onChange: function (newValue) {
                applyTheme(newValue);
              },
            },
          },
          {
            template: "Typography",
            type: "section",
          },
          {
            view: "combo",
            name: "fontFamily",
            label: "Font Family",
            value: "jakarta",
            options: ThemeData.fontOptions,
            on: {
              onChange: function (newValue) {
                applyFont(newValue);
              },
            },
          },
          {
            template: "Layout",
            type: "section",
          },
          {
            view: "radio",
            name: "layoutDensity",
            label: "Layout Density",
            value: "comfortable",
            options: ThemeData.layoutOptions,
            on: {
              onChange: function (newValue) {
                applyLayout(newValue);
              },
            },
          },
          {
            template: "Sidebar",
            type: "section",
          },
          {
            view: "switch",
            name: "sidebarCollapsed",
            label: "Collapse Sidebar by Default",
            value: 0,
          },
          {
            margin: 20,
            cols: [
              {},
              {
                view: "button",
                value: "Reset",
                width: 100,
                click: function () {
                  const form = $$("theme-form");
                  if (form) {
                    form.clear();
                    loadThemeData();
                  }
                },
              },
              {
                view: "button",
                value: "Save Changes",
                css: "webix_primary",
                width: 140,
                click: function () {
                  saveThemeSettings();
                },
              },
            ],
          },
        ],
      },
    },
  ],
};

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
      text: ThemeData.messages.loadError,
    });
  }
}

async function saveThemeSettings() {
  const form = $$("theme-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: ThemeData.messages.formError,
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
      text: ThemeData.messages.saveSuccess,
    });
  } catch (error) {
    console.error("Error saving theme data:", error);
    const message = error.detail || ThemeData.messages.saveError;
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
