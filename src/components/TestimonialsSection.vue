<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'What Our <span class="text-accent">Customers Say</span>';

const testimonials = [
  {
    initials: "EC",
    name: "Emily Carter",
    role: "Homeowner · Westlands",
    quote:
      '"HOMIVA turned our home around. The deep clean was absolutely spotless and the team was so friendly. My kitchen has never sparkled like this!"'
  },
  {
    initials: "MR",
    name: "Marcus Reed",
    role: "Small business owner · CBD Nairobi",
    quote:
      '"The laundry and ironing service is a lifesaver for our busy family. Clothes come back perfectly folded and smelling amazing. Highly recommend!"'
  },
  {
    initials: "SN",
    name: "Sophia Nguyen",
    role: "Renter · Kilimani",
    quote:
      '"We used their move-out cleaning and got our full deposit back. Professional, thorough, and on time. Couldn\'t ask for more."'
  },
  {
    initials: "DK",
    name: "David Kim",
    role: "Office manager · Kileleshwa",
    quote:
      '"Our office has never looked better. The team works quietly around our schedule and the results are consistently flawless."'
  },
  {
    initials: "OB",
    name: "Olivia Brown",
    role: "Mother of two · Lavington",
    quote:
      '"The eco-friendly products are a big plus with our two kids and a cat at home. Fresh, safe, and absolutely spotless every single time."'
  }
];

const current = ref(0);
let timer = null;

function goTo(index) {
  current.value = (index + testimonials.length) % testimonials.length;
}

function next() {
  goTo(current.value + 1);
}

function restartAutoplay() {
  clearInterval(timer);
  timer = setInterval(next, 6000);
}

function pauseAutoplay() {
  clearInterval(timer);
}

onMounted(restartAutoplay);
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <section class="section testimonials" id="testimonials">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Testimonials") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Real reviews from real families who trust HOMIVA with their homes.") }}</p>
      </div>

      <div
        class="testimonial-slider reveal"
        @mouseenter="pauseAutoplay"
        @mouseleave="restartAutoplay"
        @touchstart.passive="pauseAutoplay"
      >
        <div class="testimonial-track" :style="{ transform: 'translateX(-' + current * 100 + '%)' }">
          <figure v-for="item in testimonials" :key="item.name" class="testimonial-slide">
            <blockquote>{{ t(item.quote) }}</blockquote>
            <figcaption>
              <span class="avatar" aria-hidden="true">{{ item.initials }}</span>
              <div>
                <strong>{{ t(item.name) }}</strong>
                <span>{{ t(item.role) }}</span>
              </div>
            </figcaption>
          </figure>
        </div>
        <div class="slider-controls">
          <div class="slider-dots">
            <button
              v-for="(item, i) in testimonials"
              :key="'dot-' + item.name"
              type="button"
              :aria-label="t('Go to testimonial ' + (i + 1))"
              :class="{ active: current === i }"
              @click="goTo(i); restartAutoplay()"
            ></button>
          </div>
        </div>
      </div>

      <div class="google-rating reveal">
        <a
          href="https://www.google.com/search?q=HOMIVA+Nairobi+cleaning+reviews"
          target="_blank"
          rel="noopener"
        >
          <span class="google-rating-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09a7.02 7.02 0 0 1 0-4.18V7.07H2.18a11.86 11.86 0 0 0 0 9.86l3.66-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.55 14.97.75 12 .75 7.7.75 3.99 3.22 2.18 7.07l3.66 2.84C6.71 7.06 9.14 5.25 12 5.25z"
              />
            </svg>
          </span>
          <span class="google-rating-stars" aria-label="4.9 out of 5 stars">★★★★★</span>
          <strong>4.9 / 5</strong>
          <span class="google-rating-text">{{ t("Rated on Google by our customers") }}</span>
        </a>
      </div>
    </div>
  </section>
</template>
