const AccountData = {
  storeOptions: [
    { id: "store-001", value: "Downtown Main Street" },
    { id: "store-002", value: "Westfield Mall" },
    { id: "store-003", value: "Airport Terminal" },
    { id: "store-004", value: "Harbor District" },
  ],

  categoryOptions: [
    { id: "electronics", value: "Electronics" },
    { id: "clothing", value: "Clothing & Apparel" },
    { id: "home", value: "Home & Garden" },
    { id: "sports", value: "Sports & Outdoors" },
    { id: "beauty", value: "Beauty & Personal Care" },
  ],

  deliveryMethodOptions: [
    { id: "home", value: "Home Delivery" },
    { id: "pickup", value: "Store Pickup" },
    { id: "locker", value: "Pickup Locker" },
  ],

  deliveryTimeOptions: [
    { id: "anytime", value: "Anytime" },
    { id: "morning", value: "Morning (8AM - 12PM)" },
    { id: "afternoon", value: "Afternoon (12PM - 5PM)" },
    { id: "evening", value: "Evening (5PM - 9PM)" },
  ],

  messages: {
    loadError: "Failed to load account data",
    saveSuccess: "Account settings saved successfully",
    saveError: "Failed to save account settings",
    formError: "Please fix the errors in the form",
    passwordRequired: "Enter current password to change password",
  },
};
