<script setup>
import { ref, onMounted } from "vue";
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const cookieEn =
  'We use cookies to improve your experience. By continuing, you accept our <a href="#">privacy policy</a>.';
const visible = ref(false);

function accept() {
  try {
    localStorage.setItem("homiva-cookie", "accepted");
  } catch (e) {}
  visible.value = false;
}

onMounted(() => {
  let pref = null;
  try {
    pref = localStorage.getItem("homiva-cookie");
  } catch (e) {}
  if (pref !== "accepted") visible.value = true;
});
</script>

<template>
  <div
    class="cookie-banner"
    :class="{ show: visible }"
    role="dialog"
    :aria-label="t('Cookie consent')"
    :aria-hidden="String(!visible)"
  >
    <p v-html="t(cookieEn)"></p>
    <button type="button" class="btn btn-primary cookie-accept" @click="accept">
      {{ t("Accept") }}
    </button>
  </div>
</template>
