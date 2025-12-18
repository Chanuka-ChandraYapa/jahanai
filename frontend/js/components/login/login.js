const LoginComponent = {
  id: "login-page",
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
              template: `<h2 class='auth-title'>${LoginData.title}</h2><p class='auth-subtitle'>${LoginData.subtitle}</p>`,
              height: 80,
              borderless: true,
            },
            {
              view: "text",
              name: "email",
              label: "Email Address",
              placeholder: "Enter your email",
              required: true,
              validate: webix.rules.isEmail,
              invalidMessage: "Enter a valid email",
            },
            {
              view: "text",
              type: "password",
              name: "password",
              label: "Password",
              placeholder: "Enter your password",
              required: true,
              invalidMessage: "Password is required",
            },
            {
              view: "button",
              value: "Sign In",
              css: "webix_primary",
              height: 45,
              click: function () {
                handleLogin();
              },
            },
            {
              template:
                "<div class='auth-link'>Don't have an account? <a href='#' onclick='showRegisterPage()'>Register</a></div>",
              height: 40,
              borderless: true,
            },
          ],
        },
        {},
      ],
    },
    {},
  ],
};

async function handleLogin() {
  const form = $$("login-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: LoginData.messages.fillFields });
    return;
  }

  const values = form.getValues();

  try {
    webix.message({ type: "info", text: LoginData.messages.signingIn });

    await ApiService.login(values.email, values.password);

    webix.message({ type: "success", text: LoginData.messages.success });

    showMainApp();
  } catch (error) {
    console.error("Login error:", error);
    const message = error.detail || LoginData.messages.invalidCredentials;
    webix.message({ type: "error", text: message });
  }
}

function showRegisterPage() {
  $$("app-root").reconstruct();
  webix.ui(RegisterComponent, $$("app-root"));
}
