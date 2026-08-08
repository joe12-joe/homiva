<script setup>
import { onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "./composables/i18n.js";
import PromoBar from "./components/PromoBar.vue";
import SiteHeader from "./components/SiteHeader.vue";
import HeroSection from "./components/HeroSection.vue";
import AboutSection from "./components/AboutSection.vue";
import ServicesSection from "./components/ServicesSection.vue";
import WhySection from "./components/WhySection.vue";
import StatsSection from "./components/StatsSection.vue";
import BookingSection from "./components/BookingSection.vue";
import PricingSection from "./components/PricingSection.vue";
import TestimonialsSection from "./components/TestimonialsSection.vue";
import GoogleReviewsSection from "./components/GoogleReviewsSection.vue";
import GallerySection from "./components/GallerySection.vue";
import BeforeAfterSection from "./components/BeforeAfterSection.vue";
import FaqSection from "./components/FaqSection.vue";
import AreasSection from "./components/AreasSection.vue";
import BlogSection from "./components/BlogSection.vue";
import ReferSection from "./components/ReferSection.vue";
import ContactSection from "./components/ContactSection.vue";
import SiteFooter from "./components/SiteFooter.vue";
import WhatsAppFloat from "./components/WhatsAppFloat.vue";
import Toast from "./components/Toast.vue";
import CookieBanner from "./components/CookieBanner.vue";
import MyBookingsModal from "./components/MyBookingsModal.vue";
import AuthModal from "./components/AuthModal.vue";

const { t } = useI18n();

let scrollProgressEl = null;
let revealObserver = null;

function updateScrollProgress() {
  if (!scrollProgressEl) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  scrollProgressEl.style.width = pct + "%";
}

function setupRevealObserver() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in-view"));
    return;
  }
  revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => revealObserver.observe(el));
}

function onScroll() {
  updateScrollProgress();
}

onMounted(() => {
  scrollProgressEl = document.getElementById("scroll-progress");
  updateScrollProgress();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
  setupRevealObserver();
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", updateScrollProgress);
  if (revealObserver) revealObserver.disconnect();
});
</script>

<template>
  <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>

  <a class="skip-link" href="#main">{{ t("Skip to content") }}</a>

  <PromoBar />
  <SiteHeader />

  <main id="main">
    <HeroSection />
    <AboutSection />
    <ServicesSection />
    <WhySection />
    <StatsSection />
    <BookingSection />
    <PricingSection />
    <TestimonialsSection />
    <GoogleReviewsSection />
    <GallerySection />
    <BeforeAfterSection />
    <FaqSection />
    <AreasSection />
    <BlogSection />
    <ReferSection />
    <ContactSection />
  </main>

  <SiteFooter />
  <WhatsAppFloat />
  <Toast />
  <CookieBanner />
  <MyBookingsModal />
  <AuthModal />
</template>
