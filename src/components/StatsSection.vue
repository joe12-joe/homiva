<script setup>
import { useI18n } from "../composables/i18n.js";
import StatNumber from "./StatNumber.vue";

const { t } = useI18n();

const stats = [
  { target: 10000, suffix: "+", label: "Homes Cleaned" },
  { target: 5000, suffix: "+", label: "Laundry Orders Completed" },
  { target: 98, suffix: "%", label: "Customer Satisfaction" },
  { target: 24, suffix: "/7", label: "Customer Support" }
];
</script>

<template>
  <section class="stats" id="stats">
    <div class="container stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat reveal">
        <StatNumber :target="stat.target" :suffix="stat.suffix" />
        <span class="stat-label">{{ t(stat.label) }}</span>
      </div>
    </div>
  </section>
</template>
