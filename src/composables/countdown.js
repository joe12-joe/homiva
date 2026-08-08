import { ref, onMounted, onBeforeUnmount } from "vue";

export function nextMondayTarget() {
  const now = new Date();
  const nairobi = new Date(now.getTime() + 3 * 3600 * 1000);
  const day = nairobi.getUTCDay();
  let daysToMon = (1 - day + 7) % 7;
  if (daysToMon === 0) daysToMon = 7;
  return (
    Date.UTC(
      nairobi.getUTCFullYear(),
      nairobi.getUTCMonth(),
      nairobi.getUTCDate() + daysToMon,
      0,
      0,
      0
    ) - 3 * 3600 * 1000
  );
}

export function formatCountdown(target) {
  const diff = target - Date.now();
  const secs = Math.floor(Math.max(diff, 0) / 1000);
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return (
    d + "d " +
    String(h).padStart(2, "0") + ":" +
    String(m).padStart(2, "0") + ":" +
    String(s).padStart(2, "0")
  );
}

export function useOfferCountdown() {
  const text = ref("");
  let timer = null;
  function render() {
    text.value = formatCountdown(nextMondayTarget());
  }
  onMounted(() => {
    render();
    timer = setInterval(render, 1000);
  });
  onBeforeUnmount(() => clearInterval(timer));
  return { text };
}
