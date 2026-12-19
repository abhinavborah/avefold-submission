const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");

function readTheme() {
  try {
    const value = localStorage.getItem("profile-theme");
    return value === "light" || value === "dark" ? value : "light";
  } catch {
    return "light";
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.textContent = theme === "dark" ? "Dark mode" : "Light mode";
  try {
    localStorage.setItem("profile-theme", theme);
  } catch {}
}

setTheme(readTheme());
themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});
