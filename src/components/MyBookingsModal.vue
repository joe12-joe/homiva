<script setup>
import { computed, watch, nextTick, ref } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useBookings } from "../composables/bookings.js";
import { waLink } from "../composables/wa.js";

const { t } = useI18n();
const { list, removeBooking, open, closeBookings } = useBookings();

const modalEl = ref(null);

const isEmpty = computed(() => list.value.length === 0);

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function bookedOn(b) {
  return t("Booked on") + " " + formatDate(b.createdAt);
}

function rebookLink(b) {
  const msg =
    "Hello HOMIVA! I'd like to rebook:\nService: " + t(b.service) + "\nDate: " + (b.date || "-") + "\nTime: " + (b.time || "-") + "\nAddress: " + (b.address || "");
  return waLink(msg);
}

function onBackdrop(e) {
  if (e.target === e.currentTarget) closeBookings();
}

function onKeydown(e) {
  if (e.key === "Escape") closeBookings();
}

watch(
  () => open.value,
  (val) => {
    if (val) {
      document.addEventListener("keydown", onKeydown);
      nextTick(() => {
        if (modalEl.value) modalEl.value.focus();
      });
    } else {
      document.removeEventListener("keydown", onKeydown);
    }
  }
);
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal-overlay" @click.self="onBackdrop">
        <div
          ref="modalEl"
          class="modal modal-bookings"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          :aria-label="t('My Bookings')"
        >
          <button
            type="button"
            class="modal-close"
            :aria-label="t('Close')"
            @click="closeBookings"
          >
            ×
          </button>

          <div class="modal-head">
            <span class="section-tag">{{ t("My Bookings") }}</span>
            <h3>{{ t("My Bookings") }}</h3>
            <p>{{ t("Bookings saved on this device") }}</p>
          </div>

          <p v-if="isEmpty" class="bookings-empty">
            {{ t("No bookings yet.") }}
          </p>

          <ul v-else class="bookings-list">
            <li v-for="b in list" :key="b.id" class="booking-item">
              <div class="booking-item-head">
                <strong>{{ t(b.service) }}</strong>
                <span class="status-badge">{{ t("Pending confirmation") }}</span>
              </div>
              <p class="booking-item-line">
                {{ b.date ? b.date : "–" }}
                <template v-if="b.time"> · {{ b.time }}</template>
              </p>
              <p class="booking-item-line">{{ b.address }}</p>
              <p class="booking-item-meta">{{ bookedOn(b) }}</p>
              <div class="booking-item-actions">
                <a :href="rebookLink(b)" target="_blank" rel="noopener" class="btn btn-outline">
                  {{ t("Re-book on WhatsApp") }}
                </a>
                <button type="button" class="btn-link" @click="removeBooking(b.id)">
                  {{ t("Cancel") }}
                </button>
              </div>
            </li>
          </ul>

          <div class="modal-foot">
            <a href="#book" class="btn btn-primary btn-block" @click="closeBookings">
              {{ t("Book your first clean") }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
