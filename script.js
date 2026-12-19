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

const stage = document.querySelector(".tilt-stage");
if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  stage.addEventListener("mousemove", (event) => {
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty("--tilt-x", `${-y * 3.6}deg`);
    stage.style.setProperty("--tilt-y", `${x * 3.6}deg`);
    stage.classList.add("is-pointer-moving");
  });
  stage.addEventListener("mouseleave", () => {
    stage.classList.remove("is-pointer-moving");
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  });
}
