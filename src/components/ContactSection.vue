<script setup>
import { useI18n } from "../composables/i18n.js";

const { t } = useI18n();

const headingEn = 'We\'re Here to <span class="text-accent">Help</span>';
</script>

<template>
  <section class="section contact" id="contact">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Contact Us") }}</span>
        <h2 v-html="t(headingEn)"></h2>
        <p>{{ t("Reach out any time - our friendly team is available 24/7.") }}</p>
      </div>

      <div class="contact-grid reveal">
        <div class="contact-info">
          <div class="contact-card">
            <div>
              <h3>{{ t("Phone") }}</h3>
              <a href="tel:+254106428079">0106 428 079</a><br />
              <a href="tel:+254115338896">0115 338 896</a>
            </div>
          </div>
          <div class="contact-card">
            <div>
              <h3>{{ t("Email") }}</h3>
              <a href="mailto:hello@homiva.com">hello@homiva.com</a>
            </div>
          </div>
          <div class="contact-card">
            <div>
              <h3>{{ t("Location") }}</h3>
              <p>
                Kilimani, Nairobi, Kenya<br />
                {{ t("Serving all of Nairobi & beyond") }}
              </p>
            </div>
          </div>
          <div class="contact-card">
            <div>
              <h3>{{ t("Hours") }}</h3>
              <p>
                {{ t("Mon-Sat: 7 AM - 8 PM") }}<br />
                {{ t("Sun: 9 AM - 5 PM") }}
              </p>
            </div>
          </div>
          <div class="contact-social"></div>
        </div>

        <div
          class="contact-map"
          :aria-label="t('Map showing HOMIVA location in Kilimani, Nairobi, Kenya')"
        >
          <iframe
            src="https://maps.google.com/maps?q=Kilimani%2C%20Nairobi%2C%20Kenya&z=14&output=embed"
            loading="lazy"
            title="HOMIVA location map"
            allowfullscreen
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>
