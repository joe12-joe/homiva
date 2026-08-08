<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();
</script>

<template>
  <section class="hero" id="home">
    <div class="hero-pattern" aria-hidden="true"></div>
    <div class="container hero-inner">
      <div class="hero-content">
        <span class="hero-badge">{{ t("Trusted Residential & Commercial Cleaning") }}</span>
        <h1>{{ t("Professional House Cleaning & Laundry Services You Can Trust.") }}</h1>
        <p class="hero-sub">
          {{ t("HOMIVA brings spotless homes and fresh laundry with trained professionals, eco-friendly products, and affordable pricing - scheduled in seconds.") }}
        </p>
        <div class="hero-actions">
          <a href="#book" class="btn btn-primary btn-lg">{{ t("Book a Service") }}</a>
          <a href="#contact" class="btn btn-ghost btn-lg">{{ t("Get a Free Quote") }}</a>
        </div>
        <ul class="hero-trust">
          <li>{{ t("Eco-Friendly Products") }}</li>
          <li>{{ t("Same-Day Service") }}</li>
          <li>{{ t("Fully Insured") }}</li>
        </ul>
      </div>

      <div class="hero-media">
        <div
          class="hero-visual"
          role="img"
          :aria-label="t('Illustration of professional cleaners and fresh laundry')"
        >
          <div class="hero-visual-center">
            <span>{{ t("Spotless & Fresh") }}</span>
          </div>
        </div>
        <div class="hero-visual-sm" role="img" :aria-label="t('Fresh laundry illustration')">
          <span>{{ t("Fresh Laundry") }}</span>
        </div>
        <div class="hero-card">
          <div class="hero-card-head">
            <div>
              <strong>4.9 / 5.0</strong>
              <span>{{ t("Rated by 2,300+ customers") }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
