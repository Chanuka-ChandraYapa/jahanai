const { createHeaderComponent } = require("./header");

describe("Header Component", () => {
  test("createHeaderComponent returns toolbar config", () => {
    const header = createHeaderComponent();
    expect(header.view).toBe("toolbar");
    expect(header.id).toBe("main-header");
  });

  test("createHeaderComponent has correct number of columns", () => {
    const header = createHeaderComponent();
    expect(header.cols.length).toBe(6);
  });

  test("createHeaderComponent includes sidebar toggle", () => {
    const header = createHeaderComponent();
    expect(header.cols[0].id).toBe("sidebar-toggle");
    expect(header.cols[0].view).toBe("icon");
  });

  test("createHeaderComponent includes user template", () => {
    const header = createHeaderComponent();
    expect(header.cols[4].id).toBe("current-user");
  });
});
