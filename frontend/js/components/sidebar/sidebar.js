const SidebarComponent = {
  view: "sidebar",
  id: "main-sidebar",
  width: 220,
  collapsed: false,
  data: SidebarData.menuItems,
  on: {
    onAfterSelect: function (id) {
      handleSectionChange(id);
      if (window.innerWidth <= 425) {
        const sidebar = this;
        const sidebarNode = sidebar.getNode();
        sidebarNode.classList.remove("mobile-visible");
        hideSidebarOverlay();
        setTimeout(() => {
          sidebar.collapse();
        }, 300);
      }
    },
    onAfterRender: function () {
      const sidebar = this;
      webix.delay(function () {
        sidebar.select("account");
      });
    },
  },
};

function handleSectionChange(sectionId) {
  const title = SidebarData.sectionTitles[sectionId];
  if (!title) return;

  const contentTitle = $$("content-title");
  if (contentTitle) {
    contentTitle.setHTML(`<h2>${title}</h2>`);
  }

  const contentBody = $$("content-body");
  if (!contentBody) return;

  webix.ui(
    {
      id: "content-body",
      css: "content-body",
      rows: [getComponentForSection(sectionId)],
    },
    contentBody
  );

  if (sectionId === "account") {
    webix.delay(loadAccountData);
  } else if (sectionId === "notifications") {
    webix.delay(loadNotificationsData);
  } else if (sectionId === "theme") {
    webix.delay(loadThemeData);
  }
}

function getComponentForSection(sectionId) {
  switch (sectionId) {
    case "account":
      return AccountSettingsComponent;
    case "notifications":
      return NotificationsSettingsComponent;
    case "theme":
      return ThemeSettingsComponent;
    default:
      return {
        template: `<div class="content-placeholder"><p>${SidebarData.sectionTitles[sectionId]} - Coming soon</p></div>`,
      };
  }
}
