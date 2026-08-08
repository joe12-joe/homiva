<script setup>
import { computed, ref, watch, nextTick } from "vue";
import { useI18n } from "../composables/i18n.js";
import { renderMarkdown } from "../composables/markdown.js";
import { waLink } from "../composables/wa.js";

const props = defineProps({
  post: { type: Object, default: null }
});

const emit = defineEmits(["close"]);

const { t } = useI18n();

const modalEl = ref(null);

const rendered = computed(() => (props.post ? renderMarkdown(props.post.content) : ""));

const shareHref = computed(() =>
  props.post
    ? waLink("Check out this article from HOMIVA: " + props.post.title)
    : "#"
);

function onBackdrop(e) {
  if (e.target === e.currentTarget) emit("close");
}

function onKeydown(e) {
  if (e.key === "Escape") emit("close");
}

watch(
  () => props.post,
  (val) => {
    if (val) {
      document.addEventListener("keydown", onKeydown);
      nextTick(() => {
        if (modalEl.value) modalEl.value.focus();
        const box = modalEl.value;
        if (box) box.scrollTop = 0;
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
      <div v-if="post" class="modal-overlay" @click.self="onBackdrop">
        <div
          ref="modalEl"
          class="modal modal-blog"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          :aria-label="post.title"
        >
          <button type="button" class="modal-close" :aria-label="t('Close')" @click="emit('close')">
            ×
          </button>

          <div class="blog-post-head">
            <div class="blog-card-top">
              <span class="blog-cat">{{ t(post.category) }}</span>
              <span class="blog-date">{{ post.date }} · {{ post.readTime }}</span>
            </div>
            <h3>{{ post.title }}</h3>
          </div>

          <div class="blog-content" v-html="rendered"></div>

          <div class="blog-post-foot">
            <a :href="shareHref" target="_blank" rel="noopener" class="btn btn-outline">
              {{ t("Share this post") }}
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
