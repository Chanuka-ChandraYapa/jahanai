const { btn } = require("./button");

describe("Button Component", () => {
  test("btn returns filled button by default", () => {
    const result = btn({ label: "Test", click: () => {} });
    expect(result.view).toBe("button");
    expect(result.value).toBe("Test");
    expect(result.css).toBe("webix_primary");
  });

  test("btn returns outlined button when type is outlined", () => {
    const result = btn({ label: "Test", type: "outlined", click: () => {} });
    expect(result.css).toBe("");
  });

  test("btn sets custom width and height", () => {
    const result = btn({
      label: "Test",
      width: 200,
      height: 50,
      click: () => {},
    });
    expect(result.width).toBe(200);
    expect(result.height).toBe(50);
  });

  test("btn sets default height of 45", () => {
    const result = btn({ label: "Test", click: () => {} });
    expect(result.height).toBe(45);
  });

  test("btn sets ariaLabel from label", () => {
    const result = btn({ label: "Submit", click: () => {} });
    expect(result.ariaLabel).toBe("Submit");
  });
});
