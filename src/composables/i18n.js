import { ref, computed } from "vue";
import { enToSw, phPlaces } from "./dictionary.js";

const STORE_KEY = "homiva-lang";

const lang = ref("en");
try {
  const saved = localStorage.getItem(STORE_KEY);
  if (saved === "sw" || saved === "en") lang.value = saved;
} catch (e) {}

function applyDocLang() {
  document.documentElement.lang = lang.value === "sw" ? "sw" : "en";
}
applyDocLang();

function setLang(next) {
  const v = next === "sw" ? "sw" : "en";
  lang.value = v;
  applyDocLang();
  try {
    localStorage.setItem(STORE_KEY, v);
  } catch (e) {}
}

function toggleLang() {
  setLang(lang.value === "sw" ? "en" : "sw");
}

function norm(s) {
  return String(s).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function t(html) {
  if (lang.value === "sw") {
    const key = norm(html);
    if (enToSw[key]) return enToSw[key];
  }
  return html;
}

function ph(key) {
  return lang.value === "sw" && phPlaces[key] ? phPlaces[key] : key;
}

export function useI18n() {
  return { lang, isSw: computed(() => lang.value === "sw"), setLang, toggleLang, t, ph, enToSw, phPlaces };
}
