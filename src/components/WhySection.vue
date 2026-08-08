<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Cleaning That Gives You <span class="text-accent">Peace of Mind</span>';

const items = [
  { title: "Experienced Professionals", desc: "Vetted, trained, and supervised cleaners who treat your home like their own." },
  { title: "Affordable Prices", desc: "Transparent, flat-rate pricing with no hidden fees - ever." },
  { title: "Eco-Friendly Products", desc: "Non-toxic, biodegradable cleaning supplies that are safe for kids and pets." },
  { title: "Same-Day Service", desc: "Need a spotless space today? Same-day and next-day slots are available." },
  { title: "100% Satisfaction", desc: "Not thrilled with the result? We'll come back and re-clean it free." },
  { title: "Fully Insured", desc: "Complete liability coverage so you're protected from top to bottom." },
  { title: "Fast Online Booking", desc: "Book, reschedule, or cancel in under a minute - right from your phone." },
  { title: "Trusted by Hundreds of Families", desc: "Thousands of sparkling homes and a 4.9-star rating across reviews." }
];
</script>

<template>
  <section class="section why" id="why">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Why Choose HOMIVA") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Hundreds of families trust HOMIVA for a reason - and it shows in every sparkling result.") }}</p>
      </div>
      <div class="why-grid">
        <div v-for="item in items" :key="item.title" class="why-item reveal">
          <h3>{{ t(item.title) }}</h3>
          <p>{{ t(item.desc) }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
