webix.ready(async function () {
  webix.ui.aria = true;

  if (ApiService.isAuthenticated()) {
    await initializeTheme();
    showMainApp();
  } else {
    showLoginPage();
  }
});

function showMainApp() {
  const root = $$("app-root");
  if (root) {
    root.destructor();
  }

  HeaderComponent = createHeaderComponent();
  SidebarComponent = createSidebarComponent();

  const user = ApiService.getUser();
  if (user) {
    HeaderComponent.cols[4].data = {
      name: `${user.first_name}`,
      role:
        user.membership_type === "premium"
          ? t(HeaderData.roles.premium)
          : t(HeaderData.roles.member),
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
            ariaLabel: "Main content",
            rows: [
              {
                view: "template",
                id: "content-title",
                type: "header",
                css: "content-header",
                template: `<h2 class='content-title'>${t(
                  SidebarData.sectionTitles.account
                )}</h2>`,
                height: 50,
              },
              {
                id: "content-body",
                css: "content-body",
                rows: [
                  {
                    template: `<div class="content-placeholder" aria-live="polite"><p>Loading...</p></div>`,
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
    overlay.setAttribute("role", "presentation");
    overlay.setAttribute("aria-hidden", "true");
    overlay.addEventListener("click", toggleMobileSidebar);
    document.body.appendChild(overlay);
  }
  overlay.offsetHeight;
  overlay.classList.add("active");
  document.addEventListener("keydown", handleSidebarEscapeKey);
}

function handleSidebarEscapeKey(event) {
  if (event.key === "Escape") {
    const sidebar = $$("main-sidebar");
    if (sidebar) {
      const sidebarNode = sidebar.getNode();
      if (sidebarNode.classList.contains("mobile-visible")) {
        toggleMobileSidebar();
      }
    }
    document.removeEventListener("keydown", handleSidebarEscapeKey);
  }
}

function hideSidebarOverlay() {
  const overlay = document.querySelector(".sidebar-overlay");
  if (overlay) {
    overlay.classList.remove("active");
  }
  document.removeEventListener("keydown", handleSidebarEscapeKey);
}

function handleLogout() {
  ApiService.logout();
}
