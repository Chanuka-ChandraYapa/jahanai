const { handleRegister } = require("./register");

describe("Register Component", () => {
  test("handleRegister validates form before submission", async () => {
    const mockForm = { validate: jest.fn(() => false), getValues: jest.fn() };
    global.$$ = jest.fn(() => mockForm);

    await handleRegister();
    expect(mockForm.validate).toHaveBeenCalled();
  });

  test("handleRegister checks password match", async () => {
    const mockForm = {
      validate: jest.fn(() => true),
      getValues: jest.fn(() => ({
        password: "password1",
        confirm_password: "password2",
      })),
    };
    global.$$ = jest.fn(() => mockForm);

    await handleRegister();
    expect(webix.message).toHaveBeenCalledWith(
      expect.objectContaining({ type: "error" })
    );
  });
});
