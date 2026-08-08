<script setup>
import { ref, computed, watch, nextTick } from "vue";
import { useI18n } from "../composables/i18n.js";
import { waLink } from "../composables/wa.js";
import { supabase, isSupabaseConfigured } from "../composables/supabase.js";
import { useAuth } from "../composables/auth.js";

const props = defineProps({
  open: { type: Boolean, default: false },
  plan: { type: Object, default: null }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const { user } = useAuth();

const frequencies = [
  { visits: 1, label: "Monthly" },
  { visits: 2, label: "Bi-weekly" },
  { visits: 4, label: "Weekly" }
];

const visits = ref(1);
const name = ref("");
const phone = ref("");
const modalEl = ref(null);

const price = computed(() => {
  if (!props.plan) return 0;
  return Math.round(props.plan.monthlyNum * visits.value);
});

const savings = computed(() => {
  if (!props.plan || props.plan.perNum <= props.plan.monthlyNum) return 0;
  return Math.round(((props.plan.perNum - props.plan.monthlyNum) / props.plan.perNum) * 100);
});

function message() {
  const planName = props.plan ? t(props.plan.name) : "";
  return (
    "HOMIVA Subscription Request\n" +
    "------------------------\n" +
    "Plan: " + planName + "\n" +
    "Visits: " + visits.value + " " + t("visits / month") + "\n" +
    "Total: KSh " + price.value.toLocaleString("en-KE") + "/month\n" +
    "Name: " + name.value.trim() + "\n" +
    "Phone: " + phone.value.trim()
  );
}

function confirm() {
  window.open(waLink(message()), "_blank");
  if (isSupabaseConfigured() && supabase) {
    try {
      supabase.from("subscriptions").insert({
        user_id: user.value ? user.value.id : null,
        plan: props.plan.name,
        visits: visits.value,
        total: price.value,
        name: name.value.trim(),
        phone: phone.value.trim()
      });
    } catch (e) {
      console.error("Supabase subscription insert failed:", e);
    }
  }
  emit("close");
}

function onBackdrop(e) {
  if (e.target === e.currentTarget) emit("close");
}

function onKeydown(e) {
  if (e.key === "Escape") emit("close");
}

watch(
  () => props.open,
  (val) => {
    if (val) {
      visits.value = 1;
      name.value = "";
      phone.value = "";
      document.addEventListener("keydown", onKeydown);
      nextTick(() => {
        if (modalEl.value) modalEl.value.focus();
      });
    } else {
      document.removeEventListener("keydown", onKeydown);
    }
  }
);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open && plan"
        class="modal-overlay"
        @click.self="onBackdrop"
      >
        <div
          ref="modalEl"
          class="modal"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          :aria-label="t('Subscription')"
        >
          <button type="button" class="modal-close" :aria-label="t('Close')" @click="emit('close')">
            ×
          </button>

          <div class="modal-head">
            <span class="section-tag">{{ t("Subscription") }}</span>
            <h3>{{ t(plan.name) }}</h3>
            <p>{{ t(plan.desc) }}</p>
          </div>

          <label class="modal-label">{{ t("Choose how often we visit") }}</label>
          <div class="subs-options" role="radiogroup" :aria-label="t('Choose how often we visit')">
            <button
              v-for="freq in frequencies"
              :key="freq.visits"
              type="button"
              role="radio"
              :aria-checked="visits === freq.visits"
              class="subs-option"
              :class="{ active: visits === freq.visits }"
              @click="visits = freq.visits"
            >
              <strong>{{ t(freq.label) }}</strong>
              <span>{{ freq.visits }} {{ t("visits / month") }}</span>
            </button>
          </div>

          <div class="subs-total">
            <div>
              <span>{{ t("Total per month") }}</span>
              <strong>KSh {{ price.toLocaleString("en-KE") }}</strong>
            </div>
            <span v-if="savings" class="subs-save">{{ t("Save 20% vs paying per visit") }}</span>
          </div>

          <div class="subs-form">
            <div class="subs-field">
              <label for="sub-name">{{ t("Your Name") }}</label>
              <input
                id="sub-name"
                v-model="name"
                type="text"
                autocomplete="name"
                :placeholder="t('Your Name')"
              />
            </div>
            <div class="subs-field">
              <label for="sub-phone">{{ t("Phone Number") }}</label>
              <input
                id="sub-phone"
                v-model="phone"
                type="tel"
                autocomplete="tel"
                placeholder="0106 428 079"
              />
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-block" @click="confirm">
            {{ t("Start Subscription via WhatsApp") }}
          </button>
          <p class="subs-note">{{ t("Cancel anytime, skip or reschedule") }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
