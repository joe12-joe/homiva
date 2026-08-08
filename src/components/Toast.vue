<script setup>
import { useToast } from "../composables/toast.js";

const { toastState } = useToast();
</script>

<template>
  <div
    class="toast"
    :class="{ show: toastState.show, error: toastState.error }"
    role="status"
    aria-live="polite"
  >
    {{ toastState.message }}
  </div>
</template>
