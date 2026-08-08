<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Share HOMIVA, <span class="text-accent">Both Save</span>';

const shareUrl =
  "https://wa.me/?text=" +
  encodeURIComponent(
    "Hi there! I use HOMIVA for professional house cleaning and laundry in Nairobi. Book at homiva.com and you'll get 10% off your first clean!"
  );
</script>

<template>
  <section class="section refer" id="refer">
    <div class="container refer-inner">
      <div class="refer-content">
        <span class="section-tag">{{ t("Refer & Save") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>
          {{ t("Refer a neighbor and get 15% off your next clean - and they get 10% off their first one.") }}
        </p>
      </div>
      <a class="btn btn-accent btn-lg refer-cta" :href="shareUrl" target="_blank" rel="noopener">
        {{ t("Share your referral") }}
      </a>
    </div>
  </section>
</template>
