<script setup>
import { useI18n } from "../composables/i18n.js";
import { waLink } from "../composables/wa.js";

const { t } = useI18n();

const headingEn = 'Complete Cleaning Solutions for <span class="text-accent">Every Corner</span>';

function quickBookMessage(title) {
  return "Hello HOMIVA! I'd like to book: " + t(title) + ". Please confirm availability and pricing.";
}

const services = [
  {
    title: "Regular House Cleaning",
    desc: "Weekly or bi-weekly maintenance cleaning that keeps your home consistently fresh and tidy."
  },
  {
    title: "Deep Cleaning",
    desc: "A top-to-bottom intensive clean for every nook, cranny, and neglected surface in your home."
  },
  {
    title: "Move-in / Move-out Cleaning",
    desc: "Stress-free transition cleaning that makes your next chapter shine - bond back, guaranteed."
  },
  {
    title: "Office Cleaning",
    desc: "Professional, discreet commercial cleaning that keeps your workspace productive and presentable."
  },
  {
    title: "Laundry & Washing",
    desc: "Wash, dry, and return your clothes clean, fresh-smelling, and ready to wear."
  },
  {
    title: "Ironing & Folding",
    desc: "Crisp shirts, perfect folds, and organized closets - press-perfect care for every fabric."
  },
  {
    title: "Carpet Cleaning",
    desc: "Deep steam extraction that lifts stains, allergens, and odors from your carpets and rugs."
  },
  {
    title: "Sofa Cleaning",
    desc: "Gentle fabric and leather deep-cleaning that revives color, softness, and freshness."
  },
  {
    title: "Kitchen Cleaning",
    desc: "Degreased counters, gleaming appliances, and a sanitized food-safe kitchen."
  },
  {
    title: "Bathroom Sanitization",
    desc: "Hospital-grade disinfection for tiles, glass, fixtures, and every high-touch surface."
  },
  {
    title: "Window Cleaning",
    desc: "Streak-free glass, sills, and tracks - bright, crystal-clear views from inside and out."
  },
  {
    title: "Mattress Cleaning",
    desc: "Allergen-free, refreshed mattresses with deep steam cleaning for healthier sleep."
  }
];
</script>

<template>
  <section class="section services" id="services">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Our Services") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>
          {{ t("From sparkling kitchens to freshly folded laundry, HOMIVA covers it all - in homes, offices, and every space in between.") }}
        </p>
      </div>

      <div class="services-grid">
        <article v-for="svc in services" :key="svc.title" class="service-card reveal">
          <h3>{{ t(svc.title) }}</h3>
          <p>{{ t(svc.desc) }}</p>
          <a
            class="service-book"
            :href="waLink(quickBookMessage(svc.title))"
            target="_blank"
            rel="noopener"
          >
            {{ t("Quick Book") }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
