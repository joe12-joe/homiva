<script setup>
import { ref, onBeforeUnmount } from "vue";
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Drag to See the <span class="text-accent">HOMIVA Difference</span>';

const baWrap = ref(null);
const baBefore = ref(null);
const baDivider = ref(null);
const baHandle = ref(null);
const pos = ref(50);
let dragging = false;

function setBaPos(next) {
  pos.value = Math.max(0, Math.min(100, next));
  if (baBefore.value) {
    baBefore.value.style.clipPath = "inset(0 " + (100 - pos.value) + "% 0 0)";
  }
  if (baDivider.value) baDivider.value.style.left = pos.value + "%";
  if (baHandle.value) baHandle.value.style.left = pos.value + "%";
}

function onBaMove(clientX) {
  const rect = baWrap.value.getBoundingClientRect();
  setBaPos(((clientX - rect.left) / rect.width) * 100);
}

function onPointerDown(e) {
  dragging = true;
  baWrap.value.setPointerCapture(e.pointerId);
  baWrap.value.classList.add("dragging");
  onBaMove(e.clientX);
}

function onPointerMove(e) {
  if (dragging) onBaMove(e.clientX);
}

function stopBaDrag() {
  dragging = false;
  if (baWrap.value) baWrap.value.classList.remove("dragging");
}

function onHandleKeydown(e) {
  const cur = pos.value;
  if (e.key === "ArrowRight" || e.key === "ArrowUp") {
    e.preventDefault();
    setBaPos(cur + 5);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
    e.preventDefault();
    setBaPos(cur - 5);
  }
}

onBeforeUnmount(stopBaDrag);
</script>

<template>
  <section class="section before-after" id="results">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Real Results") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Slide the handle to compare a typical deep-clean transformation.") }}</p>
      </div>
      <div
        ref="baWrap"
        class="ba-wrap reveal"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="stopBaDrag"
        @pointercancel="stopBaDrag"
      >
        <div class="ba-after" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
            :alt="t('After HOMIVA deep clean')"
            loading="lazy"
          />
        </div>
        <div ref="baBefore" class="ba-before" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"
            :alt="t('Before HOMIVA deep clean')"
            loading="lazy"
          />
        </div>
        <div ref="baDivider" class="ba-divider" aria-hidden="true"></div>
        <div
          ref="baHandle"
          class="ba-handle"
          role="slider"
          :aria-label="t('Before and after comparison')"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="String(Math.round(pos))"
          tabindex="0"
          @keydown="onHandleKeydown"
        >
          <span class="ba-handle-icon" aria-hidden="true">&lt;&gt;</span>
        </div>
        <span class="ba-label ba-label-before">{{ t("Before") }}</span>
        <span class="ba-label ba-label-after">{{ t("After") }}</span>
      </div>
    </div>
  </section>
</template>
