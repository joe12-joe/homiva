<script setup>
import { ref } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useToast } from "../composables/toast.js";
import { useBookings } from "../composables/bookings.js";
import { supabase, isSupabaseConfigured } from "../composables/supabase.js";

const { t } = useI18n();
const { showToast } = useToast();
const { openBookings } = useBookings();

const email = ref("");
const newsletterMsg = ref("");

function subscribe() {
  const value = email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    newsletterMsg.value = t("Please enter a valid email address.");
    return;
  }
  let subscribed = false;
  try {
    subscribed = localStorage.getItem("homiva-newsletter") === "1";
  } catch (e) {}
  if (subscribed) {
    newsletterMsg.value = t("You're already subscribed.");
    showToast(t("You're already subscribed."), false);
    return;
  }
  if (isSupabaseConfigured() && supabase) {
    supabase
      .from("subscribers")
      .insert({ email: value })
      .then(({ error }) => {
        if (!error) {
          email.value = "";
          newsletterMsg.value = t("Thanks for subscribing!");
          showToast(t("Thanks for subscribing!"), false);
        }
      });
    return;
  }
  try {
    localStorage.setItem("homiva-newsletter", "1");
  } catch (e) {}
  email.value = "";
  newsletterMsg.value = t("Thanks for subscribing!");
  showToast(t("Thanks for subscribing!"), false);
}

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services" },
  { href: "#pricing", label: "Pricing" },
  { href: "#book", label: "Book Now" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faqs", label: "FAQs" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "Contact" },
  { modal: "bookings", label: "My Bookings" }
];

const serviceLinks = [
  { href: "#services", label: "House Cleaning" },
  { href: "#services", label: "Deep Cleaning" },
  { href: "#services", label: "Laundry & Washing" },
  { href: "#services", label: "Ironing & Folding" },
  { href: "#services", label: "Carpet & Sofa Cleaning" },
  { href: "#services", label: "Office Cleaning" }
];
</script>

<template>
  <footer class="footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a href="#home" class="logo footer-logo" :aria-label="t('HOMIVA home')">
          <svg class="logo-mark" viewBox="0 0 512 512" aria-hidden="true">
            <defs>
              <linearGradient id="lg-ftr" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stop-color="#16335f" />
                <stop offset="1" stop-color="#2c5bb3" />
              </linearGradient>
              <linearGradient id="lg-ftr-green" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#10b981" />
                <stop offset="1" stop-color="#0fa47f" />
              </linearGradient>
            </defs>
            <rect width="512" height="512" rx="116" fill="url(#lg-ftr)" />
            <path d="M256 96 L112 250 H160 V384 H352 V250 H400 Z" fill="#ffffff" />
            <path d="M226 384 v-24 a30 30 0 0 1 60 0 v24 z" fill="url(#lg-ftr-green)" />
            <path d="M378 94 q11.3 11.3 34 34 q-11.3 11.3 -34 34 q-11.3 -11.3 -34 -34 q11.3 -11.3 34 -34 z" fill="url(#lg-ftr-green)" />
          </svg>
          <span class="logo-text">HOMI<span>VA</span></span>
        </a>
        <p>
          {{ t("Professional house cleaning and laundry services you can trust - delivered with care by trained, eco-friendly professionals.") }}
        </p>
        <form class="newsletter" novalidate @submit.prevent="subscribe">
          <label for="nl-email">{{ t("Get 10% off your first clean") }}</label>
          <p class="newsletter-sub">{{ t("Subscribe for tips, offers & more") }}</p>
          <div class="newsletter-row">
            <input
              id="nl-email"
              v-model="email"
              type="email"
              autocomplete="email"
              :placeholder="t('Your email address')"
              aria-label="Email address"
            />
            <button type="submit" class="btn btn-primary">{{ t("Subscribe") }}</button>
          </div>
          <p v-if="newsletterMsg" class="newsletter-msg" role="status">{{ newsletterMsg }}</p>
        </form>
        <div class="footer-social"></div>
      </div>

      <div class="footer-col">
        <h3>{{ t("Quick Links") }}</h3>
        <ul>
          <li v-for="link in quickLinks" :key="link.label">
            <button
              v-if="link.modal"
              type="button"
              class="footer-link-btn"
              @click="openBookings"
            >
              {{ t(link.label) }}
            </button>
            <a v-else :href="link.href">{{ t(link.label) }}</a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>{{ t("Services") }}</h3>
        <ul>
          <li v-for="link in serviceLinks" :key="link.label">
            <a :href="link.href">{{ t(link.label) }}</a>
          </li>
        </ul>
      </div>

      <div class="footer-col">
        <h3>{{ t("Company Information") }}</h3>
        <ul class="footer-contact">
          <li>{{ t("Kilimani, Nairobi, Kenya") }}</li>
          <li>
            <a href="tel:+254106428079">0106 428 079</a> / <a href="tel:+254115338896">0115 338 896</a>
          </li>
          <li>
            <a href="mailto:hello@homiva.com">hello@homiva.com</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container footer-bottom-inner">
        <p>{{ t("Copyright © HOMIVA 2026. All rights reserved.") }}</p>
        <ul>
          <li><a href="#">{{ t("Privacy Policy") }}</a></li>
          <li><a href="#">{{ t("Terms & Conditions") }}</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
