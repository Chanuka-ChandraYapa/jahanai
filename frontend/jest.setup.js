// Mock global dependencies
global.t = jest.fn((key) => key);
global.tOptions = jest.fn((arr) => arr);
global.webix = { message: jest.fn(), rules: { isEmail: jest.fn() } };
global.$$ = jest.fn();

// Import btn component
const { btn } = require("./js/components/button/button");
global.btn = btn;

// Mock data objects
global.LoginData = {
  title: "Login",
  labels: {},
  placeholders: {},
  validationMessages: {},
  messages: {},
};
global.RegisterData = {
  title: "Register",
  labels: {},
  placeholders: {},
  validationMessages: {},
  messages: {},
};
global.HeaderData = {
  labels: {
    appName: "RetailHub",
    toggleSidebar: "Toggle",
    signOut: "Sign Out",
  },
  defaultUser: { name: "Guest", role: "Member", avatar: "G" },
  roles: { premium: "Premium", member: "Member" },
};
global.SidebarData = {
  menuItems: [],
  sectionTitles: { account: "Account" },
};
global.AccountData = {
  labels: {},
  placeholders: {},
  validationMessages: {},
  messages: {},
};
global.NotificationsData = {
  labels: {},
  frequencyOptions: [],
  alertTypeOptions: [],
  messages: {},
};
global.ThemeData = {
  labels: {},
  themeOptions: [],
  fontOptions: [],
  layoutOptions: [],
  fontFamilies: { jakarta: "Plus Jakarta Sans" },
  messages: {},
};
global.PrivacyData = {
  labels: {},
  visibilityOptions: [],
  messages: {},
};
global.LanguageData = {
  languages: [
    { id: "en", value: "English", nativeName: "English", flag: "🇬🇧" },
    { id: "si", value: "Sinhala", nativeName: "සිංහල", flag: "🇱🇰" },
  ],
};

global.I18nService = { currentLocale: "en", setLocale: jest.fn() };
global.ApiService = {
  isAuthenticated: jest.fn(() => false),
  getUser: jest.fn(),
  login: jest.fn(),
  register: jest.fn(),
  getUserProfile: jest.fn(),
  updateUserProfile: jest.fn(),
  getNotificationSettings: jest.fn(),
  updateNotificationSettings: jest.fn(),
  getThemeSettings: jest.fn(),
  updateThemeSettings: jest.fn(),
  getPrivacySettings: jest.fn(),
  updatePrivacySettings: jest.fn(),
};

// Mock component functions
global.createLanguageSelector = jest.fn(() => ({
  view: "richselect",
  id: "language-selector",
}));
global.createAccountSettingsComponent = jest.fn(() => ({
  rows: [{ view: "scrollview" }],
}));
global.createNotificationsSettingsComponent = jest.fn(() => ({
  rows: [{ view: "scrollview" }],
}));
global.createThemeSettingsComponent = jest.fn(() => ({
  rows: [{ view: "scrollview" }],
}));
global.createPrivacySettingsComponent = jest.fn(() => ({
  rows: [{ view: "scrollview" }],
}));
global.loadPrivacyData = jest.fn();
global.showMainApp = jest.fn();
global.showLoginPage = jest.fn();
