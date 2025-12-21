function showRegisterPage() {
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
            id: "register-form",
            css: "auth-form",
            width: 400,
            elementsConfig: {
              labelPosition: "top",
            },
            elements: [
              {
                template: `<h2 class='auth-title'>${t(
                  RegisterData.title
                )}</h2><p class='auth-subtitle'>${t(
                  RegisterData.subtitle
                )}</p>`,
                height: 80,
                borderless: true,
              },
              {
                cols: [
                  {
                    view: "text",
                    name: "first_name",
                    label: t(RegisterData.labels.firstName),
                    placeholder: t(RegisterData.placeholders.firstName),
                    required: true,
                    ariaLabel: t(RegisterData.labels.firstName),
                  },
                  {
                    view: "text",
                    name: "last_name",
                    label: t(RegisterData.labels.lastName),
                    placeholder: t(RegisterData.placeholders.lastName),
                    required: true,
                    ariaLabel: t(RegisterData.labels.lastName),
                  },
                ],
              },
              {
                view: "text",
                name: "email",
                label: t(RegisterData.labels.email),
                placeholder: t(RegisterData.placeholders.email),
                required: true,
                validate: webix.rules.isEmail,
                invalidMessage: t(RegisterData.validationMessages.invalidEmail),
                ariaLabel: t(RegisterData.labels.email),
              },
              {
                view: "text",
                type: "password",
                name: "password",
                label: t(RegisterData.labels.password),
                placeholder: t(RegisterData.placeholders.password),
                required: true,
                validate: function (value) {
                  return value && value.length >= 8;
                },
                invalidMessage: t(
                  RegisterData.validationMessages.passwordLength
                ),
                ariaLabel: t(RegisterData.labels.password),
              },
              {
                view: "text",
                type: "password",
                name: "confirm_password",
                label: t(RegisterData.labels.confirmPassword),
                placeholder: t(RegisterData.placeholders.confirmPassword),
                required: true,
                ariaLabel: t(RegisterData.labels.confirmPassword),
              },
              btn({
                label: t(RegisterData.labels.createAccount),
                click: handleRegister,
              }),
              {
                template: `<div class='auth-link'>${t(
                  RegisterData.labels.hasAccount
                )} <a href='javascript:showLoginPage()'>${t(
                  RegisterData.labels.signIn
                )}</a></div>`,
                height: 40,
                borderless: true,
              },
              { height: 20 },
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

async function handleRegister() {
  const form = $$("register-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: t(RegisterData.messages.fillFields) });
    return;
  }

  const values = form.getValues();

  if (values.password !== values.confirm_password) {
    webix.message({
      type: "error",
      text: t(RegisterData.messages.passwordMismatch),
    });
    return;
  }

  try {
    await ApiService.register({
      email: values.email,
      password: values.password,
      first_name: values.first_name,
      last_name: values.last_name,
    });

    webix.message({
      type: "success",
      text: t(RegisterData.messages.success),
    });
    showLoginPage();
  } catch (error) {
    const message =
      error.email?.[0] ||
      error.detail ||
      t(RegisterData.messages.registrationFailed);
    webix.message({ type: "error", text: message });
  }
}

if (typeof module !== "undefined")
  module.exports = { showRegisterPage, handleRegister };
