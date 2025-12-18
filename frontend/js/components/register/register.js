const RegisterComponent = {
  id: "register-page",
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
              template: `<h2 class='auth-title'>${RegisterData.title}</h2><p class='auth-subtitle'>${RegisterData.subtitle}</p>`,
              height: 80,
              borderless: true,
            },
            {
              cols: [
                {
                  view: "text",
                  name: "first_name",
                  label: "First Name",
                  placeholder: "John",
                  required: true,
                },
                {
                  view: "text",
                  name: "last_name",
                  label: "Last Name",
                  placeholder: "Doe",
                  required: true,
                },
              ],
            },
            {
              view: "text",
              name: "email",
              label: "Email Address",
              placeholder: "john.doe@example.com",
              required: true,
              validate: webix.rules.isEmail,
              invalidMessage: "Enter a valid email",
            },
            {
              view: "text",
              type: "password",
              name: "password",
              label: "Password",
              placeholder: "Minimum 8 characters",
              required: true,
              validate: function (value) {
                return value && value.length >= 8;
              },
              invalidMessage: "Password must be at least 8 characters",
            },
            {
              view: "text",
              type: "password",
              name: "confirm_password",
              label: "Confirm Password",
              placeholder: "Repeat your password",
              required: true,
              invalidMessage: "Passwords must match",
            },
            {
              view: "button",
              value: "Create Account",
              css: "webix_primary",
              height: 45,
              click: function () {
                handleRegister();
              },
            },
            {
              template:
                "<div class='auth-link'>Already have an account? <a href='#' onclick='showLoginPage()'>Sign In</a></div>",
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

async function handleRegister() {
  const form = $$("register-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: RegisterData.messages.fillFields });
    return;
  }

  const values = form.getValues();

  if (values.password !== values.confirm_password) {
    webix.message({
      type: "error",
      text: RegisterData.messages.passwordMismatch,
    });
    return;
  }

  try {
    webix.message({ type: "info", text: RegisterData.messages.creating });

    await ApiService.register({
      email: values.email,
      password: values.password,
      first_name: values.first_name,
      last_name: values.last_name,
    });

    webix.message({
      type: "success",
      text: RegisterData.messages.success,
    });

    showLoginPage();
  } catch (error) {
    console.error("Register error:", error);
    const message =
      error.email?.[0] ||
      error.detail ||
      RegisterData.messages.registrationFailed;
    webix.message({ type: "error", text: message });
  }
}

function showLoginPage() {
  $$("app-root").destructor();
  webix.ui(LoginComponent);
  $$("login-page").config.id = "app-root";
}
