<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();
</script>

<template>
  <a
    href="https://wa.me/254106428079"
    class="whatsapp-float"
    target="_blank"
    rel="noopener"
    :aria-label="t('Chat with HOMIVA on WhatsApp')"
  >
    <span>{{ t("WhatsApp Us") }}</span>
  </a>
</template>
