const root = document.documentElement;
const accents = new Set(["orange", "aqua", "blue", "purple", "red"]);
const themes = new Set(["light", "dark"]);

function readPreference(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return allowed.has(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

const preferredTheme = matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";
root.dataset.theme = readPreference("profile-theme", themes, preferredTheme);
root.dataset.accent = readPreference("profile-accent", accents, "orange");

const themeColor = document.querySelector('meta[name="theme-color"]');
if (themeColor) {
  themeColor.content = root.dataset.theme === "dark" ? "#282828" : "#fbf1c7";
}

document.addEventListener("DOMContentLoaded", () => {
  const card = document.querySelector(".card");
  const stage = document.querySelector(".tilt-stage");
  const faces = document.querySelector(".faces");
  const flipButton = document.querySelector(".details-toggle");
  const themeButton = document.querySelector(".theme-toggle");
  const front = document.querySelector(".front-face");
  const back = document.querySelector(".back-face");
  const accentRadios = document.querySelectorAll('input[name="accent"]');
  const selectedAccent = document.querySelector(".accent-selected");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const canTrackPointer = matchMedia("(hover: hover) and (pointer: fine)");
  selectedAccent.textContent =
    root.dataset.accent[0].toUpperCase() + root.dataset.accent.slice(1);

  function setFlipped(flipped) {
    card.classList.toggle("is-flipped", flipped);
    flipButton.setAttribute("aria-pressed", String(flipped));
    front.inert = flipped;
    front.setAttribute("aria-hidden", String(flipped));
    back.inert = !flipped;
    back.setAttribute("aria-hidden", String(!flipped));
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    themeColor.content = theme === "dark" ? "#282828" : "#fbf1c7";
    try {
      localStorage.setItem("profile-theme", theme);
    } catch {}
  }

  flipButton.addEventListener("click", () => {
    setFlipped(flipButton.getAttribute("aria-pressed") !== "true");
  });

  themeButton.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  accentRadios.forEach((radio) => {
    radio.checked = radio.value === root.dataset.accent;
    radio.addEventListener("change", () => {
      if (!radio.checked || !accents.has(radio.value)) return;
      root.dataset.accent = radio.value;
      selectedAccent.textContent =
        radio.value[0].toUpperCase() + radio.value.slice(1);
      try {
        localStorage.setItem("profile-accent", radio.value);
      } catch {}
      if (!reducedMotion.matches) {
        card.classList.remove("is-sweeping");
        void card.offsetWidth;
        card.classList.add("is-sweeping");
      }
    });
  });

  card.addEventListener("animationend", (event) => {
    if (event.animationName === "edge-sweep") {
      card.classList.remove("is-sweeping");
    }
  });

  if (canTrackPointer.matches && !reducedMotion.matches) {
    stage.addEventListener("mousemove", (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.setProperty("--tilt-x", `${-y * 3.6}deg`);
      stage.style.setProperty("--tilt-y", `${x * 3.6}deg`);
      stage.classList.add("is-pointer-moving");
      faces.style.setProperty("--shadow-offset-x", `${-x * 12}px`);
      faces.style.setProperty(
        "--shadow-offset-y",
        `calc(var(--shadow-rest-y) - ${y * 12}px)`,
      );
    });
    stage.addEventListener("mouseleave", () => {
      stage.classList.remove("is-pointer-moving");
      stage.style.removeProperty("--tilt-x");
      stage.style.removeProperty("--tilt-y");
      faces.style.removeProperty("--shadow-offset-x");
      faces.style.removeProperty("--shadow-offset-y");
    });
  }
});
