function btn(config) {
  return {
    view: "button",
    value: config.label,
    css: config.type === "outlined" ? "" : "webix_primary",
    width: config.width,
    height: config.height || 45,
    ariaLabel: config.label,
    click: config.click,
  };
}

if (typeof module !== "undefined") module.exports = { btn };
