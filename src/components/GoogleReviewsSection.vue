<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Loved on <span class="text-accent">Google</span>';

const reviews = [
  {
    name: "Grace M.",
    initials: "GM",
    area: "Kilimani",
    time: "2 weeks ago",
    text: "Booked a deep clean and the team was punctual, friendly, and incredibly thorough. My apartment looks brand new!"
  },
  {
    name: "Brian K.",
    initials: "BK",
    area: "Westlands",
    time: "1 month ago",
    text: "Best cleaning service in Nairobi. The laundry came back perfectly folded and smelled amazing."
  },
  {
    name: "Faith N.",
    initials: "FN",
    area: "Karen",
    time: "2 months ago",
    text: "Very professional team. They used eco-friendly products, which I loved since I have kids at home."
  },
  {
    name: "Tom O.",
    initials: "TO",
    area: "Kileleshwa",
    time: "3 months ago",
    text: "They handled my move-out cleaning and I got my full deposit back. Highly recommend!"
  }
];
</script>

<template>
  <section class="section reviews" id="reviews">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Google Reviews") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Rated 4.9/5 by 2,300+ happy customers") }}</p>
      </div>

      <div class="reviews-grid">
        <article v-for="review in reviews" :key="review.name" class="review-card reveal">
          <div class="review-top">
            <span class="review-avatar" aria-hidden="true">{{ review.initials }}</span>
            <div class="review-meta">
              <strong>{{ review.name }}</strong>
              <span>{{ review.area }}</span>
            </div>
            <span class="review-google" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09a7.02 7.02 0 0 1 0-4.18V7.07H2.18a11.86 11.86 0 0 0 0 9.86l3.66-2.84z" />
                <path fill="#EA4335" d="M12 4.75c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.55 14.97.75 12 .75 7.7.75 3.99 3.22 2.18 7.07l3.66 2.84C6.71 7.06 9.14 5.25 12 5.25z" />
              </svg>
            </span>
          </div>
          <span class="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
          <p>{{ review.text }}</p>
          <span class="review-time">{{ review.time }}</span>
        </article>
      </div>

      <p class="reviews-cta reveal">
        <a
          href="https://www.google.com/search?q=HOMIVA+Nairobi+cleaning+reviews"
          target="_blank"
          rel="noopener"
        >
          {{ t("Read all reviews on Google") }}
        </a>
      </p>
    </div>
  </section>
</template>
