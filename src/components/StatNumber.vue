<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  target: { type: Number, required: true },
  suffix: { type: String, default: "" }
});

const display = ref("0");
const el = ref(null);
let observer = null;

function animate() {
  const duration = 2000;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    display.value = Math.round(props.target * eased).toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

onMounted(() => {
  if (!("IntersectionObserver" in window)) {
    animate();
    return;
  }
  observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate();
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  if (el.value) observer.observe(el.value);
});

onBeforeUnmount(() => {
  if (observer) observer.disconnect();
});
</script>

<template>
  <span ref="el" class="stat-number" :data-suffix="suffix">{{ display }}</span>
</template>
