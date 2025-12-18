const ThemeData = {
  themeOptions: [
    { id: "light", value: "Light" },
    { id: "dark", value: "Dark" },
    { id: "ocean", value: "Ocean" },
    { id: "midnight", value: "Midnight" },
  ],

  fontOptions: [
    { id: "jakarta", value: "Plus Jakarta Sans" },
    { id: "inter", value: "Inter" },
    { id: "roboto", value: "Roboto" },
    { id: "system", value: "System Default" },
  ],

  layoutOptions: [
    { id: "comfortable", value: "Comfortable" },
    { id: "compact", value: "Compact" },
    { id: "spacious", value: "Spacious" },
  ],

  fontFamilies: {
    jakarta: '"Plus Jakarta Sans", "Segoe UI", Roboto, sans-serif',
    inter: '"Inter", "Segoe UI", Roboto, sans-serif',
    roboto: '"Roboto", "Segoe UI", sans-serif',
    system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },

  messages: {
    loadError: "Failed to load theme settings",
    saveSuccess: "Theme settings saved successfully",
    saveError: "Failed to save theme settings",
    formError: "Please fix the errors in the form",
  },
};
