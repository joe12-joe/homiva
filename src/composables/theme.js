import { ref } from "vue";

const STORE_KEY = "homiva-theme";
const theme = ref("light");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(next) {
  const value = next === "dark" ? "dark" : "light";
  theme.value = value;
  document.documentElement.setAttribute("data-theme", value);
  if (themeMeta) themeMeta.setAttribute("content", value === "dark" ? "#0d1421" : "#16335f");
  try {
    localStorage.setItem(STORE_KEY, value);
  } catch (e) {}
}

function toggleTheme() {
  applyTheme(theme.value === "dark" ? "light" : "dark");
}

try {
  const saved = localStorage.getItem(STORE_KEY);
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
} catch (e) {
  applyTheme("light");
}

export function useTheme() {
  return { theme, applyTheme, toggleTheme };
}
