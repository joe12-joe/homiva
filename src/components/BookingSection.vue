<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useToast } from "../composables/toast.js";
import { useBookings } from "../composables/bookings.js";

const { t, ph } = useI18n();
const { showToast } = useToast();
const { addBooking } = useBookings();

const headingEn = 'Book Your Service in <span class="text-accent">Under a Minute</span>';

const serviceOptions = [
  "Regular House Cleaning",
  "Deep Cleaning",
  "Move-in / Move-out Cleaning",
  "Office Cleaning",
  "Laundry & Washing",
  "Ironing & Folding",
  "Carpet Cleaning",
  "Sofa Cleaning",
  "Kitchen Cleaning",
  "Bathroom Sanitization",
  "Window Cleaning",
  "Mattress Cleaning"
];
const estimates = [11500, 19500, 25500, 15500, 3200, 3200, 8500, 7500, 6500, 5500, 4500, 6000];

const form = reactive({
  name: "",
  phone: "",
  email: "",
  address: "",
  service: "",
  date: "",
  time: "",
  notes: ""
});

const errors = reactive({});

function setInvalid(field, message) {
  errors[field] = message;
}

function clearInvalid(field) {
  delete errors[field];
}

function validateField(field) {
  const value = String(form[field] || "").trim();
  const required = ["name", "phone", "email", "address", "service", "date", "time"].includes(field);

  if (required && !value) {
    setInvalid(field, "This field is required.");
    return false;
  }

  if (value) {
    if (field === "name" && value.length < 2) {
      setInvalid(field, "Please enter your full name.");
      return false;
    }
    if (field === "phone") {
      const digits = value.replace(/[^\d+]/g, "");
      if (digits.length < 7) {
        setInvalid(field, "Please enter a valid phone number.");
        return false;
      }
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setInvalid(field, "Please enter a valid email address.");
      return false;
    }
    if (field === "date") {
      const chosen = new Date(value + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        setInvalid(field, "Date cannot be in the past.");
        return false;
      }
    }
  }

  clearInvalid(field);
  return true;
}

function onBlur(field) {
  validateField(field);
}

function onInput(field) {
  if (errors[field]) validateField(field);
}

const requiredFields = ["name", "phone", "email", "address", "service", "date", "time"];

const step = ref(1);
const stepLabels = ["Choose a Service", "Schedule", "Details"];
const stepFields = {
  1: ["service"],
  2: ["address", "date", "time"],
  3: ["name", "phone", "email"]
};

function nextStep() {
  const fields = stepFields[step.value];
  let ok = true;
  fields.forEach((f) => {
    if (!validateField(f)) ok = false;
  });
  if (!ok) {
    const firstInvalid = fields.find((f) => errors[f]);
    if (firstInvalid) {
      const el = document.getElementById("bf-" + firstInvalid);
      if (el) el.focus();
    }
    return;
  }
  step.value++;
}

function prevStep() {
  if (step.value > 1) step.value--;
}

function formatKsh(n) {
  return "KSh " + n.toLocaleString("en-KE");
}

function formatDate(value) {
  if (!value) return "-";
  const d = new Date(value + "T00:00:00");
  return d.toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

const summary = computed(() => {
  const idx = form.service ? serviceOptions.indexOf(form.service) : -1;
  return {
    service: idx >= 0 ? form.service : t("Not selected yet"),
    date: formatDate(form.date),
    time: form.time || "-",
    estimate: idx >= 0 ? formatKsh(estimates[idx]) + " +" : "-"
  };
});

function submit() {
  let valid = true;
  requiredFields.forEach((f) => {
    if (!validateField(f)) valid = false;
  });
  if (!valid) {
    if (errors.service) step.value = 1;
    const firstInvalid = requiredFields.find((f) => errors[f]);
    if (firstInvalid) {
      const el = document.getElementById("bf-" + firstInvalid);
      if (el) el.focus();
    }
    return;
  }

  const message =
    "HOMIVA Booking Request\n" +
    "------------------------\n" +
    "Name: " + form.name.trim() + "\n" +
    "Phone: " + form.phone.trim() + "\n" +
    "Email: " + form.email.trim() + "\n" +
    "Address: " + form.address.trim() + "\n" +
    "Service: " + form.service + "\n" +
    "Date: " + form.date + "\n" +
    "Time: " + form.time +
    (form.notes.trim() ? "\nNotes: " + form.notes.trim() : "") + "\n" +
    "------------------------\n" +
    "Website: https://homiva.com/";

  window.open(
    "https://wa.me/254106428079?text=" + encodeURIComponent(message),
    "_blank"
  );

  addBooking({
    service: form.service,
    date: form.date,
    time: form.time,
    address: form.address,
    name: form.name.trim(),
    phone: form.phone.trim(),
    email: form.email.trim(),
    notes: form.notes.trim()
  });

  showToast("Opening WhatsApp to confirm your booking...", false);
  Object.keys(form).forEach((k) => {
    form[k] = "";
  });
  Object.keys(errors).forEach((k) => delete errors[k]);
}

const statusText = ref("");
const statusOpen = ref(false);
let statusTimer = null;

function renderOpenStatus() {
  const now = new Date();
  const nairobi = new Date(now.getTime() + 3 * 3600 * 1000);
  const day = nairobi.getUTCDay();
  const mins = nairobi.getUTCHours() * 60 + nairobi.getUTCMinutes();
  const openAt = day === 0 ? 9 * 60 : 7 * 60;
  let closeAt = 20 * 60;
  if (day === 0) closeAt = 17 * 60;
  const isOpen = mins >= openAt && mins < closeAt;

  if (isOpen) {
    const h = Math.floor(closeAt / 60);
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    statusText.value = "Open now - closes at " + h12 + ":00 " + ampm;
    statusOpen.value = true;
  } else {
    statusText.value = "Currently closed - we reopen at 7:00 AM";
    statusOpen.value = false;
  }
}

onMounted(() => {
  renderOpenStatus();
  statusTimer = setInterval(renderOpenStatus, 60000);
});

onBeforeUnmount(() => {
  clearInterval(statusTimer);
});
</script>

<template>
  <section class="section booking" id="book">
    <div class="container booking-inner">
      <div class="booking-info reveal">
        <span class="section-tag section-tag-light">{{ t("Book Now") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>
          {{ t("Tell us what you need, pick a time, and we'll handle the rest. Our team confirms within 30 minutes during business hours.") }}
        </p>
        <ul class="booking-points">
          <li>{{ t("Free cancellation up to 24 hours before") }}</li>
          <li>{{ t("All supplies & equipment provided") }}</li>
          <li>{{ t("Flexible scheduling - weekdays & weekends") }}</li>
          <li>{{ t("Pay securely via M-Pesa, Airtel Money or card") }}</li>
        </ul>
        <div class="booking-hotline">
          <div>
            <span>{{ t("Prefer to talk? Call us") }}</span>
            <a href="tel:+254106428079">0106 428 079</a>
          </div>
        </div>
        <p class="open-status" :class="statusOpen ? 'is-open' : 'is-closed'" role="status">
          {{ statusText }}
        </p>

        <div class="booking-summary">
          <h3>{{ t("Your Booking Summary") }}</h3>
          <ul class="booking-summary-list">
            <li><span>{{ t("Service") }}</span><strong>{{ summary.service }}</strong></li>
            <li><span>{{ t("Date") }}</span><strong>{{ summary.date }}</strong></li>
            <li><span>{{ t("Time") }}</span><strong>{{ summary.time }}</strong></li>
            <li><span>{{ t("Estimate") }}</span><strong>{{ summary.estimate }}</strong></li>
          </ul>
          <p class="booking-summary-note">{{ t("Final quote confirmed before we start.") }}</p>
        </div>
      </div>

      <form class="booking-form reveal" novalidate @submit.prevent="submit">
        <div class="form-head">
          <h3>{{ t("Request a Cleaning") }}</h3>
          <p>{{ t("Fields marked * are required.") }}</p>
        </div>

        <ol class="wizard-indicator" :aria-label="t('Booking steps')">
          <li
            v-for="(label, i) in stepLabels"
            :key="label"
            :class="{ active: step === i + 1, done: step > i + 1 }"
          >
            <span class="wizard-dot">{{ step > i + 1 ? "✓" : i + 1 }}</span>
            <span class="wizard-label">{{ t(label) }}</span>
          </li>
        </ol>

        <div v-show="step === 1" class="wizard-step">
          <div class="form-field">
            <span class="form-field-label">{{ t("Choose a Service") }} *</span>
            <div class="service-options-grid">
              <button
                v-for="(svc, idx) in serviceOptions"
                :key="svc"
                type="button"
                class="service-option"
                :class="{ active: form.service === svc }"
                @click="form.service = svc; clearInvalid('service')"
              >
                <span class="service-option-name">{{ t(svc) }}</span>
                <span class="service-option-price">{{ formatKsh(estimates[idx]) }}+</span>
              </button>
            </div>
            <span v-if="errors.service" class="error-msg">{{ errors.service }}</span>
          </div>
        </div>

        <div v-show="step === 2" class="wizard-step">
          <p class="wizard-hint">{{ t("Tell us when suits you.") }}</p>
          <div class="form-grid">
            <div class="form-field form-field-full">
              <label for="bf-address">Home Address *</label>
              <input
                id="bf-address"
                type="text"
                autocomplete="street-address"
                :class="{ invalid: errors.address }"
                :placeholder="ph('Street, City, ZIP')"
                v-model="form.address"
                @blur="onBlur('address')"
                @input="onInput('address')"
              />
              <span v-if="errors.address" class="error-msg">{{ errors.address }}</span>
            </div>
            <div class="form-field">
              <label for="bf-date">Preferred Date *</label>
              <input
                id="bf-date"
                type="date"
                :class="{ invalid: errors.date }"
                v-model="form.date"
                @blur="onBlur('date')"
                @change="onInput('date')"
              />
              <span v-if="errors.date" class="error-msg">{{ errors.date }}</span>
            </div>
            <div class="form-field">
              <label for="bf-time">Preferred Time *</label>
              <input
                id="bf-time"
                type="time"
                :class="{ invalid: errors.time }"
                v-model="form.time"
                @blur="onBlur('time')"
                @change="onInput('time')"
              />
              <span v-if="errors.time" class="error-msg">{{ errors.time }}</span>
            </div>
          </div>
        </div>

        <div v-show="step === 3" class="wizard-step">
          <p class="wizard-hint">{{ t("Add your contact details so we can confirm.") }}</p>
          <div class="form-grid">
            <div class="form-field">
              <label for="bf-name">Full Name *</label>
              <input
                id="bf-name"
                type="text"
                autocomplete="name"
                :class="{ invalid: errors.name }"
                :placeholder="ph('e.g. Jane Smith')"
                v-model="form.name"
                @blur="onBlur('name')"
                @input="onInput('name')"
              />
              <span v-if="errors.name" class="error-msg">{{ errors.name }}</span>
            </div>
            <div class="form-field">
              <label for="bf-phone">Phone Number *</label>
              <input
                id="bf-phone"
                type="tel"
                autocomplete="tel"
                :class="{ invalid: errors.phone }"
                placeholder="0106 428 079"
                v-model="form.phone"
                @blur="onBlur('phone')"
                @input="onInput('phone')"
              />
              <span v-if="errors.phone" class="error-msg">{{ errors.phone }}</span>
            </div>
            <div class="form-field">
              <label for="bf-email">Email Address *</label>
              <input
                id="bf-email"
                type="email"
                autocomplete="email"
                :class="{ invalid: errors.email }"
                placeholder="you@example.com"
                v-model="form.email"
                @blur="onBlur('email')"
                @input="onInput('email')"
              />
              <span v-if="errors.email" class="error-msg">{{ errors.email }}</span>
            </div>
            <div class="form-field form-field-full">
              <label for="bf-notes">Additional Notes</label>
              <textarea
                id="bf-notes"
                rows="3"
                :placeholder="ph('Any special requests, pets, access instructions...')"
                v-model="form.notes"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="wizard-nav">
          <button v-if="step > 1" type="button" class="btn btn-outline" @click="prevStep">
            {{ t("Back") }}
          </button>
          <button v-if="step < 3" type="button" class="btn btn-primary" @click="nextStep">
            {{ t("Continue") }}
          </button>
          <button v-else type="submit" class="btn btn-primary">{{ t("Confirm Booking") }}</button>
        </div>
        <p class="form-note">{{ t("Your details are safe and never shared.") }}</p>
      </form>
    </div>
  </section>
</template>
