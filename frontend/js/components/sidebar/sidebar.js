function createSidebarComponent() {
  return {
    view: "sidebar",
    id: "main-sidebar",
    width: 220,
    collapsed: false,
    ariaLabel: "Main navigation",
    data: tOptions(SidebarData.menuItems),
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
}

// Keep SidebarComponent for backward compatibility
let SidebarComponent = createSidebarComponent();

function handleSectionChange(sectionId) {
  const title = SidebarData.sectionTitles[sectionId];
  if (!title) return;

  const contentTitle = $$("content-title");
  if (contentTitle) {
    contentTitle.setHTML(`<h2>${t(title)}</h2>`);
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
  } else if (sectionId === "privacy") {
    webix.delay(loadPrivacyData);
  }
}

function getComponentForSection(sectionId) {
  switch (sectionId) {
    case "account":
      return createAccountSettingsComponent();
    case "notifications":
      return createNotificationsSettingsComponent();
    case "theme":
      return createThemeSettingsComponent();
    case "privacy":
      return createPrivacySettingsComponent();
    default:
      return {
        template: `<div class="content-placeholder"><p>${t(
          SidebarData.sectionTitles[sectionId]
        )} - Coming soon</p></div>`,
      };
  }
}

if (typeof module !== "undefined")
  module.exports = { createSidebarComponent, getComponentForSection };
