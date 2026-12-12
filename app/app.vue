<script lang="ts" setup>
import type { Collections } from "@nuxt/content";
import AppHeader from "./components/Header.vue";
import AppFooter from "./components/Footer.vue";
import PostStudioBuilder from "./components/PostStudio/technical-choice.vue";

const { locale } = useI18n();
const postID = "K8mR4vN2pL7xQ9wB";

const { data: post } = await useAsyncData(
  computed(() => `inide-opensya-featured:${postID}:${locale.value}`),
  () => {
    const collection = ["content", "blog", locale.value];

    const post = queryCollection(collection.join("_") as keyof Collections)
      .where("index", "=", postID)
      .first();

    return post;
  },
);
</script>

<template>
  <UApp>
    <!-- <ClientOnly>
      <PostStudioBuilder />
    </ClientOnly> -->
    <div
      v-if="post"
      color="neutral"
      class="bg-primary dark text-default hidden px-5 h-10 relative z-150 items-center"
      close
    >
      <nuxt-link
        class="absolute inset-0"
        :to="
          $localePath({
            name: 'blog-slugs',
            params: { slugs: post.path.split('/').filter(Boolean).join('/') },
          })
        "
      />

      <UContainer class="pointer-events-none">
        <div class="flex">
          <div class="truncate">
            {{ $t("announcement.message") }}
          </div>

          <div class="ml-auto">
            <UButton
              :label="$t('announcement.action')"
              color="neutral"
              variant="ghost"
              class="rounded-4xl"
              trailing-icon="i-lucide-arrow-right"
            />
          </div>
        </div>
      </UContainer>
    </div>

    <AppHeader />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <AppFooter />
  </UApp>
</template>
