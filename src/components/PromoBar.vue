<script setup>
import { ref } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useOfferCountdown } from "../composables/countdown.js";

const { t, lang, enToSw } = useI18n();
const { text: countdown } = useOfferCountdown();

const visible = ref(true);

const promoEn =
  'Get <strong>10% off</strong> your first clean with HOMIVA. <a href="#book">Book now</a>';

function close() {
  visible.value = false;
}
</script>

<template>
  <div v-if="visible" class="promo-bar" role="region" aria-label="Promotion">
    <p v-html="t(promoEn)"></p>
    <span class="promo-countdown" role="timer" aria-live="off">
      {{ lang === "sw" ? (enToSw || {})["Offer ends in"] : "Offer ends in" }}
      {{ countdown }}
    </span>
    <button type="button" class="promo-close" :aria-label="t('Dismiss promotion')" @click="close">
      {{ t("Close") }}
    </button>
  </div>
</template>
