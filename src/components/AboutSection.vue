<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Your Home Deserves a <span class="text-accent">Deeper Clean</span>';
const experienceEn = "Years of<br />Experience";
</script>

<template>
  <section class="section about" id="about">
    <div class="container about-inner">
      <div class="about-media reveal">
        <div class="about-visual" role="img" :aria-label="t('HOMIVA delivering a spotless home')"></div>
        <div class="about-badge">
          <strong>10+</strong>
          <span v-html="t(experienceEn)"></span>
        </div>
      </div>
      <div class="about-content reveal">
        <span class="section-tag">{{ t("About HOMIVA") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>
          {{ t("HOMIVA is a reliable cleaning company committed to delivering exceptional residential cleaning and laundry services. Every home we enter leaves us responsible for a healthier, fresher, and happier space.") }}
        </p>
        <p>
          {{ t("From weekly upkeep to deep seasonal cleans, our team arrives on time, fully equipped, and ready to transform your space.") }}
        </p>
        <ul class="about-features">
          <li>{{ t("Trained & background-checked professionals") }}</li>
          <li>{{ t("Eco-friendly, family-safe cleaning products") }}</li>
          <li>{{ t("Affordable, transparent pricing") }}</li>
          <li>{{ t("Excellent, friendly customer service") }}</li>
        </ul>
        <div class="about-actions">
          <a href="#book" class="btn btn-primary">{{ t("Book a Service") }}</a>
          <a href="#services" class="btn btn-link">{{ t("Explore Services") }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
