const HeaderComponent = {
  view: "toolbar",
  id: "main-header",
  css: "webix_dark retailhub-header",
  height: 56,
  padding: 10,
  cols: [
    {
      view: "icon",
      id: "sidebar-toggle",
      icon: "mdi mdi-menu",
      tooltip: "Toggle sidebar",
      click: function () {
        const sidebar = $$("main-sidebar");
        if (sidebar) {
          if (window.innerWidth <= 425) {
            toggleMobileSidebar();
          } else {
            sidebar.toggle();
          }
        }
      },
    },
    {
      view: "template",
      type: "clean",
      css: "header-title",
      borderless: true,
      template: `
                <div class="header-logo">
                    <span class="logo-text">RetailHub</span>
                </div>
            `,
    },
    {},
    {
      view: "template",
      type: "clean",
      id: "current-user",
      css: "header-user",
      borderless: true,
      data: HeaderData.defaultUser,
      template: function (obj) {
        return `
                    <div class="user-info">
                        <div class="user-details">
                            <span class="user-name">${obj.name}</span>
                            <span class="user-role">${obj.role}</span>
                        </div>
                        <div class="user-avatar" aria-label="User profile">${obj.avatar}</div>
                    </div>
                `;
      },
      width: window.innerWidth <= 768 ? 100 : 250,
    },
    {
      view: "icon",
      icon: "mdi mdi-logout",
      tooltip: "Sign out",
      click: function () {
        if (typeof handleLogout === "function") {
          handleLogout();
        }
      },
    },
  ],
};

function updateCurrentUser(userData) {
  const userTemplate = $$("current-user");
  if (userTemplate) {
    userTemplate.setValues(userData);
    userTemplate.refresh();
  }
}

function updateHeaderUserWidth() {
  const userTemplate = $$("current-user");
  if (userTemplate) {
    const newWidth = window.innerWidth <= 768 ? 100 : 250;
    userTemplate.define("width", newWidth);
    userTemplate.resize();
  }
}

window.addEventListener("resize", updateHeaderUserWidth);
