<script setup>
import { ref, watch, nextTick } from "vue";
import { useI18n } from "../composables/i18n.js";
import { useAuth } from "../composables/auth.js";
import { useToast } from "../composables/toast.js";

const props = defineProps({
  open: { type: Boolean, default: false }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();
const { user, signIn, signUp, signOut } = useAuth();
const { showToast } = useToast();

const mode = ref("signin");
const email = ref("");
const password = ref("");
const loading = ref(false);
const errorMsg = ref("");
const modalEl = ref(null);

async function submit() {
  errorMsg.value = "";
  if (!email.value.trim() || password.value.length < 6) {
    errorMsg.value = t("Please enter a valid email and password (min 6 characters).");
    return;
  }
  loading.value = true;
  const { error } = mode.value === "signin" ? await signIn(email.value.trim(), password.value) : await signUp(email.value.trim(), password.value);
  loading.value = false;
  if (error) {
    errorMsg.value = error.message;
    return;
  }
  if (mode.value === "signup") {
    showToast(t("Account created! Check your email to confirm."), false);
  } else {
    showToast(t("Welcome back!"), false);
    emit("close");
  }
}

function onBackdrop(e) {
  if (e.target === e.currentTarget) emit("close");
}

function onKeydown(e) {
  if (e.key === "Escape") emit("close");
}

watch(
  () => props.open,
  (val) => {
    if (val) {
      mode.value = "signin";
      email.value = "";
      password.value = "";
      errorMsg.value = "";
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
          class="modal modal-auth"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          :aria-label="t('My Bookings')"
        >
          <button type="button" class="modal-close" :aria-label="t('Close')" @click="emit('close')">
            ×
          </button>

          <div v-if="user" class="modal-head">
            <span class="section-tag">{{ t("My Bookings") }}</span>
            <h3>{{ user.email }}</h3>
            <p>{{ t("You are signed in.") }}</p>
            <button type="button" class="btn btn-outline" @click="signOut; emit('close')">
              {{ t("Sign out") }}
            </button>
          </div>

          <div v-else>
            <div class="modal-head">
              <span class="section-tag">{{ t("Account") }}</span>
              <h3>{{ mode === "signin" ? t("Sign in") : t("Create an account") }}</h3>
              <p>
                {{
                  mode === "signin"
                    ? t("Sign in to view your bookings on any device.")
                    : t("Create an account to track your bookings.")
                }}
              </p>
            </div>

            <form class="subs-form" novalidate @submit.prevent="submit">
              <div class="subs-field subs-field-full">
                <label for="auth-email">Email</label>
                <input
                  id="auth-email"
                  v-model="email"
                  type="email"
                  autocomplete="email"
                  placeholder="you@example.com"
                />
              </div>
              <div class="subs-field subs-field-full">
                <label for="auth-password">Password</label>
                <input
                  id="auth-password"
                  v-model="password"
                  type="password"
                  autocomplete="current-password"
                  :placeholder="t('Your password')"
                />
              </div>
            </form>

            <p v-if="errorMsg" class="subs-msg" role="alert">{{ errorMsg }}</p>

            <button type="button" class="btn btn-primary btn-block" :disabled="loading" @click="submit">
              {{ loading ? t("Please wait...") : (mode === "signin" ? t("Sign in") : t("Create account")) }}
            </button>

            <button type="button" class="auth-switch" @click="mode = mode === 'signin' ? 'signup' : 'signin'">
              {{
                mode === "signin"
                  ? t("Don't have an account? Sign up")
                  : t("Already have an account? Sign in")
              }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
