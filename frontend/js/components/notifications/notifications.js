const NotificationsSettingsComponent = {
  rows: [
    {
      view: "scrollview",
      scroll: "y",
      body: {
        view: "form",
        id: "notifications-form",
        css: "notifications-form",
        paddingX: 50,
        elementsConfig: {
          labelPosition: "top",
        },
        elements: [
          {
            template: "Email Notifications",
            type: "section",
          },
          {
            view: "switch",
            name: "emailEnabled",
            label: "Enable Email Notifications",
            value: 1,
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "combo",
                name: "emailFrequency",
                label: "Email Frequency",
                value: "daily",
                options: NotificationsData.frequencyOptions,
                minWidth: 200,
              },
              {
                view: "combo",
                name: "emailAlertType",
                label: "Alert Type",
                value: "all",
                options: NotificationsData.alertTypeOptions,
                minWidth: 200,
              },
            ],
          },
          {
            template: "Push Notifications",
            type: "section",
          },
          {
            view: "switch",
            name: "pushEnabled",
            label: "Enable Push Notifications",
            value: 1,
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "combo",
                name: "pushFrequency",
                label: "Push Frequency",
                value: "realtime",
                options: NotificationsData.frequencyOptions,
                minWidth: 200,
              },
              {
                view: "combo",
                name: "pushAlertType",
                label: "Alert Type",
                value: "important",
                options: NotificationsData.alertTypeOptions,
                minWidth: 200,
              },
            ],
          },
          {
            template: "Retail Alerts",
            type: "section",
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "checkbox",
                name: "orderUpdates",
                labelRight: "Order Status Updates",
                value: 1,
                minWidth: 200,
              },
              {
                view: "checkbox",
                name: "promotions",
                labelRight: "Promotions & Deals",
                value: 1,
                minWidth: 200,
              },
            ],
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "checkbox",
                name: "priceAlerts",
                labelRight: "Price Drop Alerts",
                value: 1,
                minWidth: 200,
              },
              {
                view: "checkbox",
                name: "stockAlerts",
                labelRight: "Back in Stock Alerts",
                value: 1,
                minWidth: 200,
              },
            ],
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "checkbox",
                name: "loyaltyUpdates",
                labelRight: "Loyalty Points & Rewards",
                value: 1,
                minWidth: 200,
              },
              {
                view: "checkbox",
                name: "newArrivals",
                labelRight: "New Arrivals in Favorites",
                value: 0,
                minWidth: 200,
              },
            ],
          },
          {
            margin: 20,
            cols: [
              {},
              {
                view: "button",
                value: "Reset",
                width: 100,
                click: function () {
                  const form = $$("notifications-form");
                  if (form) {
                    form.clear();
                    loadNotificationsData();
                  }
                },
              },
              {
                view: "button",
                value: "Save Changes",
                css: "webix_primary",
                width: 140,
                click: function () {
                  saveNotificationsSettings();
                },
              },
            ],
          },
        ],
      },
    },
  ],
};

async function loadNotificationsData() {
  const form = $$("notifications-form");
  if (!form) return;

  try {
    const settings = await ApiService.getNotificationSettings();

    form.setValues({
      emailEnabled: settings.email_enabled ? 1 : 0,
      emailFrequency: settings.email_frequency || "daily",
      emailAlertType: settings.email_alert_type || "all",
      pushEnabled: settings.push_enabled ? 1 : 0,
      pushFrequency: settings.push_frequency || "realtime",
      pushAlertType: settings.push_alert_type || "important",
      orderUpdates: settings.order_updates ? 1 : 0,
      promotions: settings.promotions ? 1 : 0,
      priceAlerts: settings.price_alerts ? 1 : 0,
      stockAlerts: settings.stock_alerts ? 1 : 0,
      loyaltyUpdates: settings.loyalty_updates ? 1 : 0,
      newArrivals: settings.new_arrivals ? 1 : 0,
    });
  } catch (error) {
    console.error("Error loading notifications data:", error);
    webix.message({
      type: "error",
      text: NotificationsData.messages.loadError,
    });
  }
}

async function saveNotificationsSettings() {
  const form = $$("notifications-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: NotificationsData.messages.formError,
    });
    return;
  }

  const values = form.getValues();

  try {
    const updateData = {
      email_enabled: !!values.emailEnabled,
      email_frequency: values.emailFrequency,
      email_alert_type: values.emailAlertType,
      push_enabled: !!values.pushEnabled,
      push_frequency: values.pushFrequency,
      push_alert_type: values.pushAlertType,
      order_updates: !!values.orderUpdates,
      promotions: !!values.promotions,
      price_alerts: !!values.priceAlerts,
      stock_alerts: !!values.stockAlerts,
      loyalty_updates: !!values.loyaltyUpdates,
      new_arrivals: !!values.newArrivals,
    };

    await ApiService.updateNotificationSettings(updateData);

    webix.message({
      type: "success",
      text: NotificationsData.messages.saveSuccess,
    });
  } catch (error) {
    console.error("Error saving notifications data:", error);
    const message = error.detail || NotificationsData.messages.saveError;
    webix.message({
      type: "error",
      text: message,
    });
  }
}
