<script setup>
import { ref } from "vue";
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'Frequently Asked <span class="text-accent">Questions</span>';

const faqs = [
  {
    q: "How much does HOMIVA cleaning cost?",
    a: "Pricing depends on your home's size and the service you choose. Basic cleaning starts at KSh 11,500 per visit, standard at KSh 19,500, and premium deep cleans at KSh 32,000. Every booking includes a free, no-obligation quote before we start."
  },
  {
    q: "How do I book a cleaning service?",
    a: "Book in under a minute using the form above, call us directly, or message us on WhatsApp. You'll get a confirmation within 30 minutes during business hours."
  },
  {
    q: "What is the laundry turnaround time?",
    a: "Standard laundry is returned within 24-48 hours. Need it faster? Same-day and express turnaround is available for an additional fee."
  },
  {
    q: "Do I need to provide cleaning supplies?",
    a: "No. HOMIVA brings all eco-friendly supplies and professional equipment. If you prefer a specific product for a surface, just note it in your booking and we're happy to use it."
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, Apple Pay, Google Pay, bank transfer, and cash on completion. Secure online payment links are sent with your invoice."
  },
  {
    q: "Can I cancel or reschedule my booking?",
    a: "Absolutely. Reschedule or cancel for free up to 24 hours before your appointment - no questions asked. Cancellations inside 24 hours may incur a small fee."
  },
  {
    q: "Which areas do you cover?",
    a: "We cover the greater metro area and surrounding suburbs within a 30-mile radius. Enter your address when booking and we'll confirm availability instantly."
  },
  {
    q: "Are your cleaners insured and background-checked?",
    a: "Yes. Every HOMIVA professional is background-checked, fully trained, and our company carries complete liability insurance for your peace of mind."
  }
];

const openIndex = ref(-1);
const answers = ref({});

function setAnswerRef(el, index) {
  if (el) answers.value[index] = el;
}

function toggle(index) {
  const isOpen = openIndex.value === index;
  const wasOpen = openIndex.value;

  if (wasOpen !== -1 && answers.value[wasOpen]) {
    answers.value[wasOpen].style.maxHeight = null;
  }

  openIndex.value = isOpen ? -1 : index;
  if (!isOpen && answers.value[index]) {
    answers.value[index].style.maxHeight = answers.value[index].scrollHeight + "px";
  }
}
</script>

<template>
  <section class="section faq" id="faqs">
    <div class="container faq-inner">
      <div class="faq-head reveal">
        <span class="section-tag">{{ t("FAQs") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Everything you need to know about pricing, booking, and how we work.") }}</p>
        <a href="#contact" class="btn btn-outline">{{ t("Still have questions?") }}</a>
      </div>

      <div class="faq-list reveal">
        <div
          v-for="(item, index) in faqs"
          :key="item.q"
          class="faq-item"
          :class="{ open: openIndex === index }"
        >
          <button
            type="button"
            class="faq-question"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span>{{ item.q }}</span>
          </button>
          <div :ref="(el) => setAnswerRef(el, index)" class="faq-answer">
            <p>{{ t(item.a) }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
