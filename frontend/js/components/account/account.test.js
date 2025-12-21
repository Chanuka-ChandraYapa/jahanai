const {
  createAccountSettingsComponent,
  saveAccountSettings,
} = require("./account");

describe("Account Component", () => {
  test("createAccountSettingsComponent returns form structure", () => {
    const component = createAccountSettingsComponent();
    expect(component.rows).toBeDefined();
    expect(component.rows[0].view).toBe("scrollview");
  });

  test("saveAccountSettings validates form", async () => {
    const mockForm = { validate: jest.fn(() => false), getValues: jest.fn() };
    global.$$ = jest.fn(() => mockForm);

    await saveAccountSettings();
    expect(mockForm.validate).toHaveBeenCalled();
  });

  test("saveAccountSettings requires current password for new password", async () => {
    const mockForm = {
      validate: jest.fn(() => true),
      getValues: jest.fn(() => ({
        newPassword: "newpass",
        currentPassword: "",
      })),
    };
    global.$$ = jest.fn(() => mockForm);

    await saveAccountSettings();
    expect(webix.message).toHaveBeenCalledWith(
      expect.objectContaining({ type: "error" })
    );
  });
});
