const AccountSettingsComponent = {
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
            template: "Personal Information",
            type: "section",
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "text",
                name: "firstName",
                label: "First Name",
                placeholder: "Enter your first name",
                required: true,
                invalidMessage: "First name is required",
                minWidth: 200,
              },
              {
                view: "text",
                name: "lastName",
                label: "Last Name",
                placeholder: "Enter your last name",
                required: true,
                invalidMessage: "Last name is required",
                minWidth: 200,
              },
            ],
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "text",
                name: "email",
                label: "Email Address",
                placeholder: "your.email@example.com",
                required: true,
                validate: webix.rules.isEmail,
                invalidMessage: "Enter a valid email address",
                minWidth: 200,
              },
              {
                view: "text",
                name: "phone",
                label: "Phone Number",
                placeholder: "For order updates",
                validate: function (value) {
                  return !value || /^[\d\s\-+()]{10,}$/.test(value);
                },
                invalidMessage: "Enter a valid phone number",
                minWidth: 200,
              },
            ],
          },
          {
            template: "Shopping Preferences",
            type: "section",
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "combo",
                name: "preferredStore",
                label: "Preferred Store",
                placeholder: "For in-store pickup",
                options: AccountData.storeOptions,
                minWidth: 200,
              },
              {
                view: "combo",
                name: "preferredCategory",
                label: "Favorite Category",
                placeholder: "For personalized offers",
                options: AccountData.categoryOptions,
                minWidth: 200,
              },
            ],
          },
          {
            template: "Delivery Preferences",
            type: "section",
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "combo",
                name: "deliveryMethod",
                label: "Preferred Delivery",
                value: "home",
                options: AccountData.deliveryMethodOptions,
                minWidth: 200,
              },
              {
                view: "combo",
                name: "deliveryTime",
                label: "Preferred Time Slot",
                value: "anytime",
                options: AccountData.deliveryTimeOptions,
                minWidth: 200,
              },
            ],
          },
          {
            template: "Security",
            type: "section",
          },
          {
            view: "flexlayout",
            cols: [
              {
                view: "text",
                type: "password",
                name: "currentPassword",
                label: "Current Password",
                placeholder: "Enter to change password",
                minWidth: 200,
              },
              {
                view: "text",
                type: "password",
                name: "newPassword",
                label: "New Password",
                placeholder: "Leave blank to keep current",
                validate: function (value) {
                  if (!value) return true;
                  return value.length >= 8;
                },
                invalidMessage: "Password must be at least 8 characters",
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
                  const form = $$("account-form");
                  if (form) {
                    form.clear();
                    loadAccountData();
                  }
                },
              },
              {
                view: "button",
                value: "Save Changes",
                css: "webix_primary",
                width: 140,
                click: function () {
                  saveAccountSettings();
                },
              },
            ],
          },
        ],
      },
    },
  ],
};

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
      text: AccountData.messages.loadError,
    });
  }
}

async function saveAccountSettings() {
  const form = $$("account-form");
  if (!form) return;

  if (!form.validate()) {
    webix.message({
      type: "error",
      text: AccountData.messages.formError,
    });
    return;
  }

  const values = form.getValues();

  if (values.newPassword && !values.currentPassword) {
    webix.message({
      type: "error",
      text: AccountData.messages.passwordRequired,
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
      text: AccountData.messages.saveSuccess,
    });
  } catch (error) {
    console.error("Error saving account data:", error);
    const message =
      error.current_password?.[0] ||
      error.new_password?.[0] ||
      error.detail ||
      AccountData.messages.saveError;
    webix.message({
      type: "error",
      text: message,
    });
  }
}
