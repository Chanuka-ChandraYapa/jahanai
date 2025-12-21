const { handleLogin } = require("./login");

describe("Login Component", () => {
  test("handleLogin validates form before submission", async () => {
    const mockForm = { validate: jest.fn(() => false), getValues: jest.fn() };
    global.$$ = jest.fn(() => mockForm);

    await handleLogin();
    expect(mockForm.validate).toHaveBeenCalled();
    expect(mockForm.getValues).not.toHaveBeenCalled();
  });

  test("handleLogin gets form values when valid", async () => {
    const mockForm = {
      validate: jest.fn(() => true),
      getValues: jest.fn(() => ({ email: "test@test.com", password: "pass" })),
    };
    global.$$ = jest.fn(() => mockForm);
    global.ApiService = { login: jest.fn().mockResolvedValue({}) };
    global.showMainApp = jest.fn();

    await handleLogin();
    expect(mockForm.getValues).toHaveBeenCalled();
  });
});
