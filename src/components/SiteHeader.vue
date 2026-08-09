<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useTheme } from "../composables/theme.js";
import { useBookings } from "../composables/bookings.js";
import { useAuth } from "../composables/auth.js";
import { isSupabaseConfigured } from "../composables/supabase.js";
import AuthModal from "./AuthModal.vue";

const { t, lang, toggleLang } = useI18n();
const { theme, toggleTheme } = useTheme();
const { openBookings } = useBookings();
const { user } = useAuth();

const supabaseReady = isSupabaseConfigured();
const authOpen = ref(false);

const scrolled = ref(false);
const menuOpen = ref(false);

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#book", label: "Book Now" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faqs", label: "FAQs" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" }
];

const activeSection = ref("home");

function onScroll() {
  scrolled.value = window.scrollY > 10;
}

function onKeydown(e) {
  if (e.key === "Escape") closeMenu();
}

function closeMenu() {
  menuOpen.value = false;
  document.body.style.overflow = "";
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
  document.body.style.overflow = menuOpen.value ? "hidden" : "";
}

let spy = null;

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("keydown", onKeydown);
  onScroll();

  if ("IntersectionObserver" in window) {
    spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          const hit = navLinks.find((l) => l.href === "#" + id);
          if (hit) activeSection.value = id;
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  document.removeEventListener("keydown", onKeydown);
  if (spy) spy.disconnect();
  document.body.style.overflow = "";
});
</script>

<template>
  <header class="site-header" :class="{ scrolled }">
    <nav class="navbar container" aria-label="Main navigation">
      <a href="#home" class="logo" :aria-label="t('HOMIVA home')">
        <svg class="logo-mark" viewBox="0 0 512 512" aria-hidden="true">
          <defs>
            <linearGradient id="lg-hdr" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#16335f" />
              <stop offset="1" stop-color="#2c5bb3" />
            </linearGradient>
            <linearGradient id="lg-hdr-green" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#10b981" />
              <stop offset="1" stop-color="#0fa47f" />
            </linearGradient>
          </defs>
          <rect width="512" height="512" rx="116" fill="url(#lg-hdr)" />
          <path d="M256 96 L112 250 H160 V384 H352 V250 H400 Z" fill="#ffffff" />
          <path d="M226 384 v-24 a30 30 0 0 1 60 0 v24 z" fill="url(#lg-hdr-green)" />
          <path d="M378 94 q11.3 11.3 34 34 q-11.3 11.3 -34 34 q-11.3 -11.3 -34 -34 q11.3 -11.3 34 -34 z" fill="url(#lg-hdr-green)" />
        </svg>
        <span class="logo-text">HOMI<span>VA</span></span>
      </a>

      <div class="nav-menu" :class="{ open: menuOpen }" id="nav-menu">
        <ul class="nav-links">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="nav-link"
              :class="{ active: activeSection === link.href.slice(1) }"
              @click="closeMenu"
            >
              {{ t(link.label) }}
            </a>
          </li>
        </ul>

        <div class="nav-menu-foot">
          <a href="#contact" class="btn btn-accent nav-menu-cta" @click="closeMenu">
            {{ t("Get a Free Quote") }}
          </a>
          <button
            v-if="supabaseReady && !user"
            type="button"
            class="nav-bookings nav-menu-account"
            @click="authOpen = true"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
            </svg>
            <span>{{ t("Account") }}</span>
          </button>
          <div class="nav-menu-toggles">
            <button
              class="lang-toggle"
              :aria-label="lang === 'sw' ? 'Switch to English' : 'Switch to Kiswahili'"
              :aria-pressed="lang === 'sw'"
              @click="toggleLang"
            >
              {{ lang === "sw" ? "English" : "Kiswahili" }}
            </button>
            <button
              class="theme-toggle"
              :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
              :aria-pressed="theme === 'dark'"
              @click="toggleTheme"
            >
              {{ theme === "dark" ? "Light" : "Dark" }}
            </button>
          </div>
        </div>
      </div>

      <a href="#contact" class="btn btn-accent nav-cta">{{ t("Get a Free Quote") }}</a>

      <div class="nav-actions">
        <button
          type="button"
          class="nav-bookings"
          :aria-label="t('My Bookings')"
          @click="openBookings"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
          </svg>
          <span>{{ t("My Bookings") }}</span>
        </button>
        <button
          v-if="supabaseReady && !user"
          type="button"
          class="nav-bookings nav-account"
          :aria-label="t('Account')"
          @click="authOpen = true"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
          </svg>
          <span>{{ t("Account") }}</span>
        </button>
        <button
          v-if="supabaseReady && user"
          type="button"
          class="nav-bookings nav-user"
          :aria-label="t('My Bookings')"
          @click="openBookings"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" />
          </svg>
          <span>{{ user.email }}</span>
        </button>

        <button
          class="lang-toggle"
          :aria-label="lang === 'sw' ? 'Switch to English' : 'Switch to Kiswahili'"
          :aria-pressed="lang === 'sw'"
          @click="toggleLang"
        >
          {{ lang === "sw" ? "English" : "Kiswahili" }}
        </button>

        <button
          class="theme-toggle"
          :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          :aria-pressed="theme === 'dark'"
          @click="toggleTheme"
        >
          {{ theme === "dark" ? "Light" : "Dark" }}
        </button>
      </div>

      <button
        class="nav-toggle"
        :class="{ open: menuOpen }"
        :aria-label="t('Open menu')"
        :aria-expanded="menuOpen"
        aria-controls="nav-menu"
        @click="toggleMenu"
      >
        <span></span><span></span><span></span>
      </button>
    </nav>

    <AuthModal :open="authOpen" @close="authOpen = false" />
  </header>
</template>
