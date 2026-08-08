<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Areas We <span class="text-accent">Serve</span>';

const areas = [
  "Kilimani",
  "Westlands",
  "Kileleshwa",
  "Lavington",
  "Karen",
  "Lang'ata",
  "South B",
  "South C",
  "Kasarani",
  "Ruaka",
  "Kitusuru",
  "Ngong Road",
  "Kiambu Road",
  "Kitengela"
];
</script>

<template>
  <section class="section areas" id="areas">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Service Areas") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Proudly serving homes and offices across Nairobi and its environs.") }}</p>
      </div>
      <ul class="areas-list reveal">
        <li v-for="area in areas" :key="area">{{ t(area) }}</li>
      </ul>
    </div>
  </section>
</template>
