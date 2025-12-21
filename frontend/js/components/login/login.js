function showLoginPage() {
  const root = $$("app-root");
  if (root) {
    root.destructor();
  }

  webix.ui({
    id: "app-root",
    css: "auth-page",
    rows: [
      {},
      {
        cols: [
          {},
          {
            view: "form",
            id: "login-form",
            css: "auth-form",
            width: 400,
            elementsConfig: {
              labelPosition: "top",
            },
            elements: [
              {
                template: `<h2 class='auth-title'>${t(
                  LoginData.title
                )}</h2><p class='auth-subtitle'>${t(LoginData.subtitle)}</p>`,
                height: 80,
                borderless: true,
              },
              {
                view: "text",
                name: "email",
                label: t(LoginData.labels.email),
                placeholder: t(LoginData.placeholders.email),
                required: true,
                validate: webix.rules.isEmail,
                invalidMessage: t(LoginData.validationMessages.invalidEmail),
                ariaLabel: t(LoginData.labels.email),
              },
              {
                view: "text",
                type: "password",
                name: "password",
                label: t(LoginData.labels.password),
                placeholder: t(LoginData.placeholders.password),
                required: true,
                invalidMessage: t(
                  LoginData.validationMessages.passwordRequired
                ),
                ariaLabel: t(LoginData.labels.password),
              },
              btn({ label: t(LoginData.labels.signIn), click: handleLogin }),
              {
                template: `<div class='auth-link'>${t(
                  LoginData.labels.noAccount
                )} <a href='javascript:showRegisterPage()'>${t(
                  LoginData.labels.register
                )}</a></div>`,
                height: 40,
                borderless: true,
              },
              createLanguageSelector({ width: 150 }),
            ],
          },
          {},
        ],
      },
      {},
    ],
  });
}

async function handleLogin() {
  const form = $$("login-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: t(LoginData.messages.fillFields) });
    return;
  }

  const values = form.getValues();

  try {
    await ApiService.login(values.email, values.password);
    webix.message({ type: "success", text: t(LoginData.messages.success) });
    showMainApp();
  } catch (error) {
    const message = error.detail || t(LoginData.messages.invalidCredentials);
    webix.message({ type: "error", text: message });
  }
}

if (typeof module !== "undefined")
  module.exports = { showLoginPage, handleLogin };
