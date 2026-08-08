<script setup>
import { ref, nextTick } from "vue";
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'See the <span class="text-accent">HOMIVA Difference</span>';

const filters = [
  { key: "all", label: "All" },
  { key: "kitchen", label: "Kitchen" },
  { key: "bathroom", label: "Bathroom" },
  { key: "living", label: "Living Room" },
  { key: "laundry", label: "Laundry" },
  { key: "beforeafter", label: "Before & After" }
];
const activeFilter = ref("all");

const items = [
  {
    category: "kitchen",
    gradient: "linear-gradient(150deg, #0fa47f, #10b981)",
    img: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200&auto=format&fit=crop",
    alt: "Sparkling clean kitchen",
    label: "Kitchen",
    caption: "Sparkling Kitchen"
  },
  {
    category: "bathroom",
    gradient: "linear-gradient(150deg, #1b3a6b, #2c5bb3)",
    img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1200&auto=format&fit=crop",
    alt: "Spotless bathroom",
    label: "Bathroom",
    caption: "Spotless Bathroom"
  },
  {
    category: "living",
    gradient: "linear-gradient(150deg, #20468a, #6f9ce0)",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop",
    alt: "Organized living room",
    label: "Living Room",
    caption: "Organized Living Room"
  },
  {
    category: "laundry",
    gradient: "linear-gradient(150deg, #0b7a5f, #2fd4a0)",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop",
    alt: "Folded laundry",
    label: "Laundry",
    caption: "Folded Laundry"
  },
  {
    category: "beforeafter",
    gradient: "linear-gradient(135deg, #10263f 50%, #10b981 50%)",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    alt: "Freshly cleaned home interior",
    label: "Before & After",
    caption: "Before & After"
  },
  {
    category: "kitchen",
    gradient: "linear-gradient(150deg, #2c5bb3, #0fa47f)",
    img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1200&auto=format&fit=crop",
    alt: "Gleaming kitchen countertops",
    label: "Countertops",
    caption: "Gleaming Countertops"
  },
  {
    category: "living",
    gradient: "linear-gradient(150deg, #1b3a6b, #7fb3e8)",
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1200&auto=format&fit=crop",
    alt: "Fresh living space",
    label: "Living Space",
    caption: "Fresh Living Space"
  },
  {
    category: "laundry",
    gradient: "linear-gradient(150deg, #0fa47f, #3ee6b0)",
    img: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?q=80&w=1200&auto=format&fit=crop",
    alt: "Crisp ironed clothing",
    label: "Ironing",
    caption: "Crisp Ironing"
  },
  {
    category: "beforeafter",
    gradient: "linear-gradient(135deg, #16335f 50%, #2fd4a0 50%)",
    img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1200&auto=format&fit=crop",
    alt: "Restored clean bathroom",
    label: "Sanitized",
    caption: "Restored Bathroom"
  }
];

function isHidden(item) {
  return activeFilter.value !== "all" && activeFilter.value !== item.category;
}

const lbOpen = ref(false);
const lbHtml = ref("");
const lbCaption = ref("");
const lbg = ref("");
const lbCloseBtn = ref(null);
let lastFocused = null;

function openLightbox(e) {
  const el = e.currentTarget;
  const art = el.querySelector(".gallery-art");
  const cap = el.querySelector("figcaption span");
  if (art) {
    lbHtml.value = art.innerHTML;
    lbg.value = getComputedStyle(el).backgroundImage;
  }
  if (cap) lbCaption.value = cap.textContent;
  lastFocused = document.activeElement;
  lbOpen.value = true;
  document.body.style.overflow = "hidden";
  nextTick(() => {
    if (lbCloseBtn.value) lbCloseBtn.value.focus();
  });
}

function closeLightbox() {
  lbOpen.value = false;
  document.body.style.overflow = "";
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

function onKeydown(e) {
  if (e.key === "Escape" && lbOpen.value) closeLightbox();
}
</script>

<template>
  <section class="section gallery" id="gallery">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Our Work") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>
          {{ t("Sparkling kitchens, spotless bathrooms, organized living rooms, and beautifully folded laundry.") }}
        </p>
      </div>

      <div class="gallery-filters reveal">
        <button
          v-for="filter in filters"
          :key="filter.key"
          type="button"
          class="gallery-filter"
          :class="{ active: activeFilter === filter.key }"
          @click="activeFilter = filter.key"
        >
          {{ t(filter.label) }}
        </button>
      </div>

      <div class="gallery-grid reveal">
        <figure
          v-for="(item, index) in items"
          :key="item.caption + '-' + index"
          class="gallery-item"
          :class="{ hidden: isHidden(item) }"
          :style="{ '--g': item.gradient }"
          tabindex="0"
          role="button"
          @click="openLightbox"
          @keydown.enter="openLightbox"
          @keydown.space.prevent="openLightbox"
        >
          <div class="gallery-art" aria-hidden="true">
            <img :src="item.img" :alt="t(item.alt)" loading="lazy" />
            <span>{{ t(item.label) }}</span>
          </div>
          <figcaption>
            <span>{{ t(item.caption) }}</span>
          </figcaption>
        </figure>
      </div>
    </div>

    <div
      class="lightbox"
      :class="{ open: lbOpen }"
      role="dialog"
      aria-modal="true"
      :aria-label="t('Image viewer')"
      :aria-hidden="String(!lbOpen)"
      @keydown="onKeydown"
      @click.self="closeLightbox"
    >
      <button
        ref="lbCloseBtn"
        type="button"
        class="lightbox-close"
        :aria-label="t('Close image viewer')"
        @click="closeLightbox"
      >
        ✕
      </button>
      <div class="lightbox-art" :style="{ '--lbg': lbg }" v-html="lbHtml"></div>
      <p>{{ lbCaption }}</p>
    </div>
  </section>
</template>
