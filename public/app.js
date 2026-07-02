document.querySelectorAll("[data-tab-group]").forEach((group) => {
  const panes = document.querySelectorAll(`[data-tab-pane="${group.dataset.tabGroup}"]`);
  group.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      group.querySelectorAll("[data-tab]").forEach((el) => el.classList.remove("active"));
      panes.forEach((pane) => pane.classList.remove("active"));
      button.classList.add("active");
      const pane = document.querySelector(
        `[data-tab-pane="${group.dataset.tabGroup}"][data-name="${button.dataset.tab}"]`,
      );
      if (pane) pane.classList.add("active");
    });
  });
});

document.querySelectorAll("[data-modal-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const modal = document.querySelector(button.dataset.modalOpen);
    if (modal) modal.classList.add("open");
  });
});

document.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".modal")?.classList.remove("open");
  });
});

document.querySelectorAll("[data-drawer-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const drawer = document.querySelector(button.dataset.drawerOpen);
    if (drawer) drawer.classList.add("open");
  });
});

document.querySelectorAll("[data-drawer-close]").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".drawer")?.classList.remove("open");
  });
});
