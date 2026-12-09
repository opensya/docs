<script setup lang="ts">
const { t, tm, rt } = useI18n();
const localePath = useLocalePath();

const sections = ["philosophy", "priorities", "projectDevelopment"] as const;

useSeoMeta({
  title: $t("leadership.seo.title"),
  description: $t("leadership.seo.description"),
  ogTitle: $t("leadership.seo.title"),
  ogDescription: $t("leadership.seo.description"),
});
</script>

<template>
  <section
    class="relative lg:h- flex flex-col justify- overflow-hidden border-b- border-border"
  >
    <AppPulse class="w-full h-full absolute inset-0" />

    <div
      class="absolute inset-0 bg-linear-to-b from-transparent lg:from-default via-transparent to-default"
    ></div>

    <UContainer
      class="relative mt-24 md:mt-40 mb-20 grid grid-cols-1 lg:grid-cols-2 gap-10 h-full"
    >
      <div>
        <h1 class="max-w-4xl font-notch text-4xl md:text-6xl">
          {{ $t("leadership.hero.title") }}
        </h1>
        <p class="max-w-150 mt-5 text-muted">
          {{ $t("leadership.hero.description") }}
        </p>
      </div>
    </UContainer>
  </section>

  <UContainer class="md:pb-24">
    <section
      v-for="section in sections"
      :key="section"
      :aria-labelledby="`leadership-${section}-title`"
      class="grid gap-5 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12"
    >
      <h2
        :id="`leadership-${section}-title`"
        class="font-notch-title text-h2 text-fg"
      >
        {{ t(`leadership.${section}.title`) }}
      </h2>

      <div
        class="max-w-2xl space-y-4 text-body text-ink-600 dark:text-fg-muted"
      >
        <p
          v-for="(paragraph, index) in tm(`leadership.${section}.paragraphs`)"
          :key="index"
          class="text-pretty"
        >
          {{ rt(paragraph) }}
        </p>

        <div
          v-if="section === 'projectDevelopment'"
          class="flex flex-wrap items-center gap-3 pt-2"
        >
          <UButton
            :to="localePath('/inside-opensya')"
            color="neutral"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t("leadership.projectDevelopment.primaryAction") }}
          </UButton>
        </div>
      </div>
    </section>
  </UContainer>

  <section class="relative py-24">
    <AppPulseZero class="w-full h-full absolute inset-0" />

    <div
      class="absolute inset-0 bg-linear-to-b from-default via-default to-transparent"
    ></div>

    <div class="py-16 relative">
      <div class="max-w-3xl mx-auto text-center">
        <!-- <h2 class="mt-4 text-4xl font-notch text-primary">
          {{ $t("leadership.join.title") }}
        </h2> -->

        <p class="mt-5 text-lg font-light">
          {{ $t("leadership.join.description") }}
        </p>

        <div class="mt-8 flex justify-center gap-3">
          <UButton
            :to="localePath({ name: 'projects' })"
            size="2xl"
            class="font-normal rounded-4xl"
            color="neutral"
          >
            {{ $t("leadership.join.primaryAction") }}
          </UButton>
        </div>
      </div>
    </div>
  </section>
</template>
