function createNotificationsSettingsComponent() {
  return {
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
              template: t(NotificationsData.labels.emailNotifications),
              type: "section",
            },
            {
              view: "switch",
              name: "emailEnabled",
              label: t(NotificationsData.labels.emailNotifications),
              value: 1,
              ariaLabel: t(NotificationsData.labels.emailNotifications),
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "combo",
                  name: "emailFrequency",
                  label: t(NotificationsData.labels.frequency),
                  value: "daily",
                  options: tOptions(NotificationsData.frequencyOptions),
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.frequency),
                },
                {
                  view: "combo",
                  name: "emailAlertType",
                  label: t(NotificationsData.labels.alertType),
                  value: "all",
                  options: tOptions(NotificationsData.alertTypeOptions),
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.alertType),
                },
              ],
            },
            {
              template: t(NotificationsData.labels.pushNotifications),
              type: "section",
            },
            {
              view: "switch",
              name: "pushEnabled",
              label: t(NotificationsData.labels.pushNotifications),
              value: 1,
              ariaLabel: t(NotificationsData.labels.pushNotifications),
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "combo",
                  name: "pushFrequency",
                  label: t(NotificationsData.labels.frequency),
                  value: "realtime",
                  options: tOptions(NotificationsData.frequencyOptions),
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.frequency),
                },
                {
                  view: "combo",
                  name: "pushAlertType",
                  label: t(NotificationsData.labels.alertType),
                  value: "important",
                  options: tOptions(NotificationsData.alertTypeOptions),
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.alertType),
                },
              ],
            },
            {
              template: t(NotificationsData.labels.retailAlerts),
              type: "section",
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "checkbox",
                  name: "orderUpdates",
                  labelRight: t(NotificationsData.labels.orderUpdates),
                  value: 1,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.orderUpdates),
                },
                {
                  view: "checkbox",
                  name: "promotions",
                  labelRight: t(NotificationsData.labels.promotions),
                  value: 1,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.promotions),
                },
              ],
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "checkbox",
                  name: "priceAlerts",
                  labelRight: t(NotificationsData.labels.priceDropAlerts),
                  value: 1,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.priceDropAlerts),
                },
                {
                  view: "checkbox",
                  name: "stockAlerts",
                  labelRight: t(NotificationsData.labels.backInStock),
                  value: 1,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.backInStock),
                },
              ],
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "checkbox",
                  name: "loyaltyUpdates",
                  labelRight: t(NotificationsData.labels.loyaltyPoints),
                  value: 1,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.loyaltyPoints),
                },
                {
                  view: "checkbox",
                  name: "newArrivals",
                  labelRight: t(NotificationsData.labels.newArrivals),
                  value: 0,
                  minWidth: 200,
                  ariaLabel: t(NotificationsData.labels.newArrivals),
                },
              ],
            },
            {
              margin: 20,
              cols: [
                {},
                btn({
                  label: t(NotificationsData.labels.reset),
                  type: "outlined",
                  width: 100,
                  click: function () {
                    const form = $$("notifications-form");
                    if (form) {
                      form.clear();
                      loadNotificationsData();
                    }
                  },
                }),
                btn({
                  label: t(NotificationsData.labels.save),
                  width: 140,
                  click: saveNotificationsSettings,
                }),
              ],
            },
          ],
        },
      },
    ],
  };
}

// Keep for backward compatibility
const NotificationsSettingsComponent = createNotificationsSettingsComponent();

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
      text: t(NotificationsData.messages.loadError),
    });
  }
}

async function saveNotificationsSettings() {
  const form = $$("notifications-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: t(NotificationsData.messages.formError),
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
      text: t(NotificationsData.messages.saveSuccess),
    });
  } catch (error) {
    console.error("Error saving notifications data:", error);
    const message = error.detail || t(NotificationsData.messages.saveError);
    webix.message({
      type: "error",
      text: message,
    });
  }
}

if (typeof module !== "undefined")
  module.exports = {
    createNotificationsSettingsComponent,
    loadNotificationsData,
    saveNotificationsSettings,
  };
