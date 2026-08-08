<script setup>
import { ref } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useOfferCountdown } from "../composables/countdown.js";
import SubscriptionModal from "./SubscriptionModal.vue";

const { t } = useI18n();
const { text: countdown } = useOfferCountdown();

const headingEn = 'Simple, Honest <span class="text-accent">Pricing Plans</span>';

const period = ref("per");

const subPlan = ref(null);

function openSub(plan) {
  subPlan.value = plan;
}

const plans = [
  {
    name: "Basic Cleaning",
    desc: "Ideal for small homes & routine upkeep",
    per: "11,500",
    monthly: "9,200",
    perNum: 11500,
    monthlyNum: 9200,
    perLabel: "/visit",
    monthlyLabel: "/month",
    features: [
      "2 bedrooms / 1 bathroom",
      "Dusting & vacuuming",
      "Kitchen & bathroom tidy",
      "Floors mopped",
      "All supplies included"
    ],
    cta: "Book Basic"
  },
  {
    name: "Standard Cleaning",
    popular: true,
    desc: "Best value for most homes",
    per: "19,500",
    monthly: "15,500",
    perNum: 19500,
    monthlyNum: 15500,
    perLabel: "/visit",
    monthlyLabel: "/month",
    features: [
      "Up to 4 bedrooms / 3 bathrooms",
      "Everything in Basic",
      "Baseboards & door frames",
      "Inside appliances wiped",
      "Trash removal & liner change"
    ],
    cta: "Book Standard"
  },
  {
    name: "Premium Deep Clean",
    desc: "Top-to-bottom transformation",
    per: "32,000",
    monthly: "25,500",
    perNum: 32000,
    monthlyNum: 25500,
    perLabel: "/visit",
    monthlyLabel: "/month",
    features: [
      "Everything in Standard",
      "Inside cabinets & drawers",
      "Oven & fridge degreasing",
      "Tile grout scrubbing",
      "Windows inside (per home)"
    ],
    cta: "Book Premium"
  },
  {
    name: "Laundry Packages",
    alt: true,
    desc: "Wash, dry, iron & fold",
    per: "3,200",
    monthly: "12,000",
    perNum: 3200,
    monthlyNum: 12000,
    perLabel: "/load",
    monthlyLabel: "/month",
    features: [
      "Wash, dry & fold service",
      "Premium detergent included",
      "Ironing & steaming",
      "Pickup & delivery",
      "Subscribe & save 20%"
    ],
    cta: "Book Laundry"
  }
];
</script>

<template>
  <section class="section pricing" id="pricing">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Pricing") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Flat-rate packages with no surprises. Final quote confirmed before we start.") }}</p>
      </div>
      <div class="price-toggle-wrap reveal">
        <div class="price-toggle" role="group" :aria-label="t('Billing period')">
          <button
            type="button"
            class="price-toggle-btn"
            :class="{ active: period === 'per' }"
            @click="period = 'per'"
          >
            {{ t("Per Visit") }}
          </button>
          <button
            type="button"
            class="price-toggle-btn"
            :class="{ active: period === 'monthly' }"
            @click="period = 'monthly'"
          >
            {{ t("Monthly") }}
          </button>
        </div>
      </div>
      <div class="promo-urgency reveal" role="note">
        <span class="promo-urgency-tag">{{ t("Limited time offer") }}</span>
        <strong>{{ t("This week's 10% promo ends in") }}</strong>
        <span class="promo-urgency-time" role="timer" aria-live="off">{{ countdown }}</span>
      </div>
      <div class="pricing-grid">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="price-card reveal"
          :class="{ 'price-card-popular': plan.popular, 'price-card-alt': plan.alt }"
        >
          <span v-if="plan.popular" class="popular-badge">{{ t("Most Popular") }}</span>
          <h3>{{ t(plan.name) }}</h3>
          <p class="price-card-desc">{{ t(plan.desc) }}</p>
          <div class="price">
            <span class="price-cur">KSh</span>
            <span class="price-val">{{ plan[period] }}</span>
            <span class="price-per">{{ plan[period + "Label"] }}</span>
          </div>
          <ul class="price-list">
            <li v-for="feature in plan.features" :key="feature">{{ t(feature) }}</li>
          </ul>
          <a
            href="#book"
            class="btn btn-block"
            :class="plan.popular ? 'btn-primary' : 'btn-outline'"
          >
            {{ t(plan.cta) }}
          </a>
          <button
            v-if="!plan.alt"
            type="button"
            class="btn btn-block btn-subscribe"
            @click="openSub(plan)"
          >
            {{ t("Subscribe") }}
          </button>
        </article>
      </div>
      <p class="pricing-note reveal">
        <strong>{{ t("We accept M-Pesa, Airtel Money & cards.") }}</strong>
        {{ t("Not sure what you need?") }}
        <a href="#contact">{{ t("Request a free quote") }}</a>
        {{ t("and we'll recommend the perfect package.") }}
      </p>
    </div>

    <SubscriptionModal :open="!!subPlan" :plan="subPlan" @close="subPlan = null" />
  </section>
</template>
