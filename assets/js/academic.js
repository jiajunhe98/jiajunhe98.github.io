(() => {
  const root = document.documentElement;
  const toggle = document.getElementById("light-toggle");
  if (toggle) {
    toggle.setAttribute("aria-label", toggle.title);
    toggle.setAttribute("aria-pressed", root.classList.contains("inverse"));
    toggle.addEventListener("click", () => {
      const dark = root.classList.toggle("inverse");
      toggle.setAttribute("aria-pressed", dark);
      try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch (error) {}
    });
  }
  // The publications page creates the second, topic-sorted list before this runs.
  document.querySelectorAll(".more-authors, a.bibtex").forEach((button) => {
    button.tabIndex = 0;
    button.setAttribute("role", "button");
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        button.click();
      }
    });
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", open);
      if (button.matches("a.bibtex")) {
        button.closest(".row").querySelector("div.bibtex").classList.toggle("hidden", !open);
      }
    });
  });
})();
