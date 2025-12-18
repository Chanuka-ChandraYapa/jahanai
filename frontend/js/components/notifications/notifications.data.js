const NotificationsData = {
  frequencyOptions: [
    { id: "realtime", value: "Real-time" },
    { id: "hourly", value: "Hourly Digest" },
    { id: "daily", value: "Daily Digest" },
    { id: "weekly", value: "Weekly Summary" },
  ],

  alertTypeOptions: [
    { id: "all", value: "All Alerts" },
    { id: "important", value: "Important Only" },
    { id: "minimal", value: "Minimal" },
  ],

  messages: {
    loadError: "Failed to load notification settings",
    saveSuccess: "Notification settings saved successfully",
    saveError: "Failed to save notification settings",
    formError: "Please fix the errors in the form",
  },
};
