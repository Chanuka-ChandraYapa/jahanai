const { createSidebarComponent, getComponentForSection } = require("./sidebar");

describe("Sidebar Component", () => {
  test("createSidebarComponent returns sidebar config", () => {
    const sidebar = createSidebarComponent();
    expect(sidebar.view).toBe("sidebar");
    expect(sidebar.id).toBe("main-sidebar");
  });

  test("createSidebarComponent has correct width", () => {
    const sidebar = createSidebarComponent();
    expect(sidebar.width).toBe(220);
  });

  test("createSidebarComponent is not collapsed by default", () => {
    const sidebar = createSidebarComponent();
    expect(sidebar.collapsed).toBe(false);
  });

  test("getComponentForSection returns placeholder for unknown section", () => {
    const component = getComponentForSection("unknown");
    expect(component.template).toContain("Coming soon");
  });
});
