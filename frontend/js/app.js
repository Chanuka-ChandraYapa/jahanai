webix.ready(async function () {
  webix.ui.aria = true;

  if (ApiService.isAuthenticated()) {
    await initializeTheme();
    showMainApp();
  } else {
    showLoginPage();
  }
});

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
                template:
                  "<h2 class='auth-title'>Welcome Back</h2><p class='auth-subtitle'>Sign in to your RetailHub account</p>",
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
                click: handleLogin,
              },
              {
                template:
                  "<div class='auth-link'>Don't have an account? <a href='javascript:showRegisterPage()'>Register</a></div>",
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
  });
}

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
                template:
                  "<h2 class='auth-title'>Create Account</h2><p class='auth-subtitle'>Join RetailHub today</p>",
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
              },
              {
                view: "button",
                value: "Create Account",
                css: "webix_primary",
                height: 45,
                click: handleRegister,
              },
              {
                template:
                  "<div class='auth-link'>Already have an account? <a href='javascript:showLoginPage()'>Sign In</a></div>",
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
  });
}

async function handleLogin() {
  const form = $$("login-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: "Please fill all required fields" });
    return;
  }

  const values = form.getValues();

  try {
    await ApiService.login(values.email, values.password);
    webix.message({ type: "success", text: "Login successful!" });
    showMainApp();
  } catch (error) {
    const message = error.detail || "Invalid email or password";
    webix.message({ type: "error", text: message });
  }
}

async function handleRegister() {
  const form = $$("register-form");

  if (!form.validate()) {
    webix.message({ type: "error", text: "Please fill all required fields" });
    return;
  }

  const values = form.getValues();

  if (values.password !== values.confirm_password) {
    webix.message({ type: "error", text: "Passwords do not match" });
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
      text: "Account created! Please sign in.",
    });
    showLoginPage();
  } catch (error) {
    const message = error.email?.[0] || error.detail || "Registration failed";
    webix.message({ type: "error", text: message });
  }
}

function showMainApp() {
  const root = $$("app-root");
  if (root) {
    root.destructor();
  }

  const user = ApiService.getUser();
  if (user) {
    HeaderComponent.cols[3].data = {
      name: `${user.first_name} ${user.last_name}`,
      role: user.membership_type === "premium" ? "Premium Member" : "Member",
      avatar: `${user.first_name[0]}${user.last_name[0]}`.toUpperCase(),
    };
  }

  webix.ui({
    id: "app-root",
    rows: [
      HeaderComponent,
      {
        cols: [
          SidebarComponent,
          {
            id: "main-content",
            css: "main-content-area",
            rows: [
              {
                view: "template",
                id: "content-title",
                type: "header",
                css: "content-header",
                template: "<h2 class='content-title'>Account Settings</h2>",
                height: 50,
              },
              {
                id: "content-body",
                css: "content-body",
                rows: [
                  {
                    template: `<div class="content-placeholder"><p>Loading...</p></div>`,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  });

  webix.event(window, "resize", handleResponsiveSidebar);
  handleResponsiveSidebar();
}

function handleResponsiveSidebar() {
  const sidebar = $$("main-sidebar");
  if (!sidebar) return;

  const sidebarNode = sidebar.getNode();

  if (window.innerWidth <= 425) {
    sidebarNode.classList.remove("mobile-visible");
    hideSidebarOverlay();
    sidebar.define("width", 0);
    sidebar.resize();
  } else if (window.innerWidth < 768) {
    sidebarNode.classList.remove("mobile-visible");
    hideSidebarOverlay();
    sidebar.define("width", 44);
    sidebar.resize();
    sidebar.collapse();
  } else {
    sidebarNode.classList.remove("mobile-visible");
    hideSidebarOverlay();
    sidebar.define("width", 220);
    sidebar.resize();
    sidebar.expand();
  }
}

function toggleMobileSidebar() {
  const sidebar = $$("main-sidebar");
  if (!sidebar) return;

  const sidebarNode = sidebar.getNode();
  const isVisible = sidebarNode.classList.contains("mobile-visible");

  if (isVisible) {
    sidebarNode.classList.remove("mobile-visible");
    hideSidebarOverlay();
    setTimeout(() => {
      if (window.innerWidth <= 425) {
        sidebar.collapse();
      }
    }, 300);
  } else {
    sidebar.expand();
    sidebarNode.classList.add("mobile-visible");
    showSidebarOverlay();
  }
}

function showSidebarOverlay() {
  let overlay = document.querySelector(".sidebar-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.className = "sidebar-overlay";
    overlay.addEventListener("click", function () {
      toggleMobileSidebar();
    });
    document.body.appendChild(overlay);
  }
  overlay.offsetHeight;
  overlay.classList.add("active");
}

function hideSidebarOverlay() {
  const overlay = document.querySelector(".sidebar-overlay");
  if (overlay) {
    overlay.classList.remove("active");
  }
}

function handleLogout() {
  ApiService.logout();
}
