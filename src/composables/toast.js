import { ref } from "vue";

const toastState = ref({ message: "", error: false, show: false });
let toastTimer = null;

function showToast(message, isError) {
  toastState.value = { message, error: !!isError, show: true };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastState.value.show = false;
  }, 5000);
}

export function useToast() {
  return { toastState, showToast };
}
