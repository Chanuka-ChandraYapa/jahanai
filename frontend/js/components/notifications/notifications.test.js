const {
  createNotificationsSettingsComponent,
  saveNotificationsSettings,
  loadNotificationsData,
} = require("./notifications");

describe("Notifications Component", () => {
  test("createNotificationsSettingsComponent returns form structure", () => {
    const component = createNotificationsSettingsComponent();
    expect(component.rows).toBeDefined();
    expect(component.rows[0].view).toBe("scrollview");
  });

  test("saveNotificationsSettings validates form", async () => {
    const mockForm = { validate: jest.fn(() => false), getValues: jest.fn() };
    global.$$ = jest.fn(() => mockForm);

    await saveNotificationsSettings();
    expect(mockForm.validate).toHaveBeenCalled();
  });

  test("loadNotificationsData handles missing form gracefully", async () => {
    global.$$ = jest.fn(() => null);
    await loadNotificationsData();
    // Should not throw
  });
});
