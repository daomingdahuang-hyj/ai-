const themeButtons = document.querySelectorAll(".theme-button");
const root = document.documentElement;
const storageKey = "daomin-dahuang-theme";
const themes = ["light", "dark", "aurora"];

function getInitialTheme() {
  const savedTheme = localStorage.getItem(storageKey);

  if (themes.includes(savedTheme)) {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem(storageKey, theme);

  themeButtons.forEach((button) => {
    const isActive = button.dataset.theme === theme;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setTheme(button.dataset.theme);
  });
});

setTheme(getInitialTheme());
