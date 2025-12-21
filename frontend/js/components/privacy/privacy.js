function createPrivacySettingsComponent() {
  return {
    rows: [
      {
        view: "scrollview",
        scroll: "y",
        body: {
          view: "form",
          id: "privacy-form",
          css: "privacy-form",
          paddingX: 50,
          elementsConfig: {
            labelPosition: "top",
          },
          elements: [
            {
              template: t(PrivacyData.labels.profileVisibility),
              type: "section",
            },
            {
              view: "combo",
              name: "profileVisibility",
              label: t(PrivacyData.labels.profileVisibility),
              value: "private",
              options: tOptions(PrivacyData.visibilityOptions),
              ariaLabel: t(PrivacyData.labels.profileVisibility),
            },
            {
              view: "switch",
              name: "showOnlineStatus",
              label: t(PrivacyData.labels.showOnlineStatus),
              value: 1,
              ariaLabel: t(PrivacyData.labels.showOnlineStatus),
            },
            {
              view: "switch",
              name: "showPurchaseHistory",
              label: t(PrivacyData.labels.showPurchaseHistory),
              value: 0,
              ariaLabel: t(PrivacyData.labels.showPurchaseHistory),
            },
            {
              template: t(PrivacyData.labels.dataSharing),
              type: "section",
            },
            {
              view: "switch",
              name: "allowRecommendations",
              label: t(PrivacyData.labels.allowRecommendations),
              value: 1,
              ariaLabel: t(PrivacyData.labels.allowRecommendations),
            },
            {
              view: "switch",
              name: "shareDataWithPartners",
              label: t(PrivacyData.labels.shareDataWithPartners),
              value: 0,
              ariaLabel: t(PrivacyData.labels.shareDataWithPartners),
            },
            {
              view: "switch",
              name: "allowAnalytics",
              label: t(PrivacyData.labels.allowAnalytics),
              value: 1,
              ariaLabel: t(PrivacyData.labels.allowAnalytics),
            },
            {
              template: t(PrivacyData.labels.security),
              type: "section",
            },
            {
              view: "switch",
              name: "twoFactorEnabled",
              label: t(PrivacyData.labels.twoFactorEnabled),
              value: 0,
              ariaLabel: t(PrivacyData.labels.twoFactorEnabled),
            },
            {
              margin: 20,
              cols: [
                {},
                btn({
                  label: t(PrivacyData.labels.reset),
                  type: "outlined",
                  width: 100,
                  click: function () {
                    const form = $$("privacy-form");
                    if (form) {
                      form.clear();
                      loadPrivacyData();
                    }
                  },
                }),
                btn({
                  label: t(PrivacyData.labels.save),
                  width: 140,
                  click: savePrivacySettings,
                }),
              ],
            },
          ],
        },
      },
    ],
  };
}

async function loadPrivacyData() {
  const form = $$("privacy-form");
  if (!form) return;

  try {
    const settings = await ApiService.getPrivacySettings();

    form.setValues({
      profileVisibility: settings.profile_visibility || "private",
      showOnlineStatus: settings.show_online_status ? 1 : 0,
      showPurchaseHistory: settings.show_purchase_history ? 1 : 0,
      allowRecommendations: settings.allow_recommendations ? 1 : 0,
      shareDataWithPartners: settings.share_data_with_partners ? 1 : 0,
      allowAnalytics: settings.allow_analytics ? 1 : 0,
      twoFactorEnabled: settings.two_factor_enabled ? 1 : 0,
    });
  } catch (error) {
    console.error("Error loading privacy data:", error);
    webix.message({
      type: "error",
      text: t(PrivacyData.messages.loadError),
    });
  }
}

async function savePrivacySettings() {
  const form = $$("privacy-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: t(PrivacyData.messages.formError),
    });
    return;
  }

  const values = form.getValues();

  try {
    const updateData = {
      profile_visibility: values.profileVisibility,
      show_online_status: !!values.showOnlineStatus,
      show_purchase_history: !!values.showPurchaseHistory,
      allow_recommendations: !!values.allowRecommendations,
      share_data_with_partners: !!values.shareDataWithPartners,
      allow_analytics: !!values.allowAnalytics,
      two_factor_enabled: !!values.twoFactorEnabled,
    };

    await ApiService.updatePrivacySettings(updateData);

    webix.message({
      type: "success",
      text: t(PrivacyData.messages.saveSuccess),
    });
  } catch (error) {
    console.error("Error saving privacy data:", error);
    const message = error.detail || t(PrivacyData.messages.saveError);
    webix.message({
      type: "error",
      text: message,
    });
  }
}

if (typeof module !== "undefined")
  module.exports = {
    createPrivacySettingsComponent,
    loadPrivacyData,
    savePrivacySettings,
  };
