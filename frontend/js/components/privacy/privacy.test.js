const {
  createPrivacySettingsComponent,
  savePrivacySettings,
  loadPrivacyData,
} = require("./privacy");

describe("Privacy Component", () => {
  test("createPrivacySettingsComponent returns form structure", () => {
    const component = createPrivacySettingsComponent();
    expect(component.rows).toBeDefined();
    expect(component.rows[0].view).toBe("scrollview");
  });

  test("savePrivacySettings validates form", async () => {
    const mockForm = { validate: jest.fn(() => false), getValues: jest.fn() };
    global.$$ = jest.fn(() => mockForm);

    await savePrivacySettings();
    expect(mockForm.validate).toHaveBeenCalled();
  });

  test("loadPrivacyData handles missing form gracefully", async () => {
    global.$$ = jest.fn(() => null);
    await loadPrivacyData();
  });
});
