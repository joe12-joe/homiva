<script setup>
import { ref } from "vue";
import { useI18n } from "../composables/i18n.js";
import { usePosts } from "../composables/posts.js";
import BlogPostModal from "./BlogPostModal.vue";

const { t } = useI18n();
const { posts } = usePosts();

const selected = ref(null);

function openPost(post) {
  selected.value = post;
}
</script>

<template>
  <section class="section blog" id="blog">
    <div class="container">
      <div class="section-head reveal">
        <span class="section-tag">{{ t("Blog") }}</span>
        <h2>{{ t("From Our Blog") }}</h2>
        <p>{{ t("Cleaning tips, guides & news from the HOMIVA team") }}</p>
      </div>

      <div class="blog-grid">
        <article
          v-for="post in posts"
          :key="post.id"
          class="blog-card reveal"
          @click="openPost(post)"
        >
          <div class="blog-card-top">
            <span class="blog-cat">{{ t(post.category) }}</span>
            <span class="blog-date">{{ post.date }}</span>
          </div>
          <h3>{{ post.title }}</h3>
          <p>{{ post.excerpt }}</p>
          <div class="blog-card-foot">
            <span class="blog-read-time">{{ post.readTime }}</span>
            <button type="button" class="blog-read-more" @click="openPost(post)">
              {{ t("Read More") }}
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </article>
      </div>
    </div>

    <BlogPostModal :post="selected" @close="selected = null" />
  </section>
</template>
