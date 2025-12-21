function createHeaderComponent() {
  return {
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
        tooltip: t(HeaderData.labels.toggleSidebar),
        ariaLabel: t(HeaderData.labels.toggleSidebar),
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
                    <span class="logo-text">${t(
                      HeaderData.labels.appName
                    )}</span>
                </div>
            `,
      },
      {},
      createLanguageSelector(),
      {
        view: "template",
        type: "clean",
        id: "current-user",
        css: "header-user",
        borderless: true,
        data: {
          name: t(HeaderData.defaultUser.name),
          role: t(HeaderData.defaultUser.role),
          avatar: HeaderData.defaultUser.avatar,
        },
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
        width: window.innerWidth <= 768 ? 100 : 140,
      },
      {
        view: "icon",
        icon: "mdi mdi-logout",
        tooltip: t(HeaderData.labels.signOut),
        ariaLabel: t(HeaderData.labels.signOut),
        click: function () {
          if (typeof handleLogout === "function") {
            handleLogout();
          }
        },
      },
    ],
  };
}

// Keep HeaderComponent for backward compatibility (created dynamically)
let HeaderComponent = createHeaderComponent();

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
    const newWidth = window.innerWidth <= 768 ? 50 : 140;
    userTemplate.define("width", newWidth);
    userTemplate.resize();
  }
}

window.addEventListener("resize", updateHeaderUserWidth);

if (typeof module !== "undefined")
  module.exports = { createHeaderComponent, updateCurrentUser };
