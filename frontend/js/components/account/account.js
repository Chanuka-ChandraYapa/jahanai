function createAccountSettingsComponent() {
  return {
    rows: [
      {
        view: "scrollview",
        scroll: "y",
        body: {
          view: "form",
          id: "account-form",
          css: "account-form",
          paddingX: 50,
          elementsConfig: {
            labelPosition: "top",
          },
          elements: [
            {
              template: t(AccountData.labels.personalInfo),
              type: "section",
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "text",
                  name: "firstName",
                  label: t(AccountData.labels.firstName),
                  placeholder: t(AccountData.placeholders.firstName),
                  required: true,
                  invalidMessage: t(
                    AccountData.validationMessages.firstNameRequired
                  ),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.firstName),
                },
                {
                  view: "text",
                  name: "lastName",
                  label: t(AccountData.labels.lastName),
                  placeholder: t(AccountData.placeholders.lastName),
                  required: true,
                  invalidMessage: t(
                    AccountData.validationMessages.lastNameRequired
                  ),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.lastName),
                },
              ],
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "text",
                  name: "email",
                  label: t(AccountData.labels.email),
                  placeholder: t(AccountData.placeholders.email),
                  required: true,
                  validate: webix.rules.isEmail,
                  invalidMessage: t(
                    AccountData.validationMessages.invalidEmail
                  ),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.email),
                },
                {
                  view: "text",
                  name: "phone",
                  label: t(AccountData.labels.phone),
                  placeholder: t(AccountData.placeholders.phone),
                  validate: function (value) {
                    return !value || /^[\d\s\-+()]{10,}$/.test(value);
                  },
                  invalidMessage: t(
                    AccountData.validationMessages.invalidPhone
                  ),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.phone),
                },
              ],
            },
            {
              template: t(AccountData.labels.shoppingPrefs),
              type: "section",
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "combo",
                  name: "preferredStore",
                  label: t(AccountData.labels.preferredStore),
                  placeholder: t(AccountData.placeholders.preferredStore),
                  options: tOptions(AccountData.storeOptions),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.preferredStore),
                },
                {
                  view: "combo",
                  name: "preferredCategory",
                  label: t(AccountData.labels.preferredCategory),
                  placeholder: t(AccountData.placeholders.preferredCategory),
                  options: tOptions(AccountData.categoryOptions),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.preferredCategory),
                },
              ],
            },
            {
              template: t(AccountData.labels.deliveryPrefs),
              type: "section",
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "combo",
                  name: "deliveryMethod",
                  label: t(AccountData.labels.preferredDelivery),
                  value: "home",
                  options: tOptions(AccountData.deliveryMethodOptions),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.preferredDelivery),
                },
                {
                  view: "combo",
                  name: "deliveryTime",
                  label: t(AccountData.labels.preferredTimeSlot),
                  value: "anytime",
                  options: tOptions(AccountData.deliveryTimeOptions),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.preferredTimeSlot),
                },
              ],
            },
            {
              template: t(AccountData.labels.security),
              type: "section",
            },
            {
              view: "flexlayout",
              cols: [
                {
                  view: "text",
                  type: "password",
                  name: "currentPassword",
                  label: t(AccountData.labels.currentPassword),
                  placeholder: t(AccountData.placeholders.currentPassword),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.currentPassword),
                },
                {
                  view: "text",
                  type: "password",
                  name: "newPassword",
                  label: t(AccountData.labels.newPassword),
                  placeholder: t(AccountData.placeholders.newPassword),
                  validate: function (value) {
                    if (!value) return true;
                    return value.length >= 8;
                  },
                  invalidMessage: t(
                    AccountData.validationMessages.passwordLength
                  ),
                  minWidth: 200,
                  ariaLabel: t(AccountData.labels.newPassword),
                },
              ],
            },
            {
              margin: 20,
              cols: [
                {},
                btn({
                  label: t(AccountData.labels.reset),
                  type: "outlined",
                  width: 100,
                  click: function () {
                    const form = $$("account-form");
                    if (form) {
                      form.clear();
                      loadAccountData();
                    }
                  },
                }),
                btn({
                  label: t(AccountData.labels.save),
                  width: 140,
                  click: saveAccountSettings,
                }),
              ],
            },
          ],
        },
      },
    ],
  };
}

const AccountSettingsComponent = createAccountSettingsComponent();

async function loadAccountData() {
  const form = $$("account-form");
  if (!form) return;

  try {
    const userData = await ApiService.getUserProfile();

    form.setValues({
      firstName: userData.first_name || "",
      lastName: userData.last_name || "",
      email: userData.email || "",
      phone: userData.phone || "",
      preferredStore: userData.preferences?.preferred_store || "",
      preferredCategory: userData.preferences?.preferred_category || "",
      deliveryMethod: userData.preferences?.delivery_method || "home",
      deliveryTime: userData.preferences?.delivery_time || "anytime",
    });
  } catch (error) {
    console.error("Error loading account data:", error);
    webix.message({
      type: "error",
      text: t(AccountData.messages.loadError),
    });
  }
}

async function saveAccountSettings() {
  const form = $$("account-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: t(AccountData.messages.formError),
    });
    return;
  }

  const values = form.getValues();

  if (values.newPassword && !values.currentPassword) {
    webix.message({
      type: "error",
      text: t(AccountData.messages.passwordRequired),
    });
    return;
  }

  try {
    const updateData = {
      first_name: values.firstName,
      last_name: values.lastName,
      email: values.email,
      phone: values.phone,
      preferred_store: values.preferredStore,
      preferred_category: values.preferredCategory,
      delivery_method: values.deliveryMethod,
      delivery_time: values.deliveryTime,
    };

    if (values.newPassword) {
      updateData.current_password = values.currentPassword;
      updateData.new_password = values.newPassword;
    }

    await ApiService.updateUserProfile(updateData);

    form.setValues({ currentPassword: "", newPassword: "" }, true);

    webix.message({
      type: "success",
      text: t(AccountData.messages.saveSuccess),
    });
  } catch (error) {
    console.error("Error saving account data:", error);
    const message =
      error.current_password?.[0] ||
      error.new_password?.[0] ||
      error.detail ||
      t(AccountData.messages.saveError);
    webix.message({
      type: "error",
      text: message,
    });
  }
}

if (typeof module !== "undefined")
  module.exports = {
    createAccountSettingsComponent,
    loadAccountData,
    saveAccountSettings,
  };
