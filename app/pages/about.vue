<script lang="ts" setup>
import type { Collections } from "@nuxt/content";
import type { AccordionItem } from "@nuxt/ui";

definePageMeta({
  colorMode: "light",
  i18n: {
    paths: {
      en: "/about",
      fr: "/a-propos",
      pt: "/about",
    },
  },
});

const { locale } = useI18n();
const localePath = useLocalePath();
const articleIndex = "GLwW5LR4iMMpdpcL";

useSeoMeta({
  title: $t("about.seo.title"),
  description: $t("about.seo.description"),
  ogTitle: $t("about.seo.title"),
  ogDescription: $t("about.seo.description"),
});

const { data: post } = await useAsyncData(
  computed(() => `about-article:${articleIndex}:${locale.value}`),
  () => {
    const collection = ["content", "blog", locale.value];

    return (
      queryCollection(collection.join("_") as keyof Collections)
        .where("index", "=", articleIndex)
        // .where("locale", "=", locale.value)
        .select("path")
        .first()
    );
  },
);

const story = [
  { key: "tarico", icon: "i-lucide-clipboard-list" },
  { key: "worcable", icon: "i-lucide-puzzle" },
  { key: "runable", icon: "i-lucide-server" },
  { key: "epizod", icon: "i-lucide-copy-check" },
  { key: "origin", icon: "i-lucide-globe" },
] as const;

const faq = computed(() => {
  const items: AccordionItem[] = [];

  for (let i = 0; i < 5; i++) {
    items.push({
      label: $t(`about.faq.items.${i}.question`),
      content: $t(`about.faq.items.${i}.answer`),
    });
  }

  return items;
});

const storyContent = ref<HTMLElement | null>(null);
const activeIndex = ref(0);

let frame: number | null = null;
let observer: ResizeObserver | undefined;

function updateActiveStep() {
  frame = null;

  const headings =
    storyContent.value?.querySelectorAll<HTMLElement>("[data-story-step]");

  if (!headings?.length) return;

  const activationLine = document.documentElement.clientHeight / 2;
  let nextIndex = 0;

  for (const [index, heading] of headings.entries()) {
    if (heading.getBoundingClientRect().top > activationLine) break;
    nextIndex = index;
  }

  activeIndex.value = nextIndex;
}

function scheduleUpdate() {
  if (frame === null) {
    frame = window.requestAnimationFrame(updateActiveStep);
  }
}

onMounted(() => {
  updateActiveStep();
  window.addEventListener("scroll", scheduleUpdate, {
    passive: true,
    capture: true,
  });
  window.addEventListener("resize", scheduleUpdate);

  if (storyContent.value) {
    observer = new ResizeObserver(scheduleUpdate);
    observer.observe(storyContent.value);
  }
});

onUnmounted(() => {
  window.removeEventListener("scroll", scheduleUpdate, true);
  window.removeEventListener("resize", scheduleUpdate);
  observer?.disconnect();

  if (frame !== null) window.cancelAnimationFrame(frame);
});
</script>

<template>
  <div
    class="relative h- flex flex-col justify-center overflow-hidden border-border"
  >
    <UContainer class="relative mt-40 mb-20 flex flex-col items- text-">
      <h1 class="max-w-9xl font-notch text-hero">
        {{ $t("about.hero.title") }}
      </h1>
      <p class="max-w-150 mt-5">
        {{ $t("about.hero.description") }}
      </p>

      <div v-if="post" class="mt-8 flex flex-wrap gap-3">
        <UButton
          :to="
            $localePath({
              name: 'blog-slugs',
              params: { slugs: post.path.split('/').filter(Boolean) },
            })
          "
          rel="noopener noreferrer"
          variant="solid"
          color="neutral"
          size="2xl"
          class="font-normal"
        >
          <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
          {{ $t("about.hero.primaryAction") }}
        </UButton>
      </div>
    </UContainer>
  </div>

  <section class="py-24 relative">
    <AppPulseLogo class="w-full h-full absolute inset-0" />

    <div
      class="absolute inset-0 bg-linear-to-b from-default via-transparent to-default"
    ></div>

    <UContainer class="relative">
      <h2 class="mb-16 font-notch text-2xl">
        {{ $t("about.story.title") }}
      </h2>

      <div class="grid grid-cols-[minmax(0,32rem)_auto] gap-3 sm:gap-12">
        <div ref="storyContent" class="min-w-0">
          <AppVerticalScrollIndicator>
            <div
              v-for="item in story"
              :key="item.key"
              class="ml-5 not-last:mb-32"
            >
              <h3 data-story-step class="font-notch text-2xl sm:text-3xl">
                {{ $t(`about.story.items.${item.key}.title`) }}
              </h3>

              <p class="mt-3">
                {{ $t(`about.story.items.${item.key}.description`) }}
              </p>
            </div>
          </AppVerticalScrollIndicator>
        </div>

        <div
          class="min-w-0 hidden items- justify-center max-lg:hidden"
          aria-hidden="true"
        >
          <div
            class="sticky top-[50dvh] grid size-12 -translate-y-1/2 place-items-center sm:size-48 lg:size-64"
          >
            <Transition name="story-icon" mode="out-in">
              <UIcon
                :key="story[activeIndex]!.key"
                :name="story[activeIndex]!.icon"
                class="size-full"
              />
            </Transition>
          </div>
        </div>
      </div>
    </UContainer>
  </section>

  <section>
    <UContainer>
      <!-- bg-[#e5e4db] dark:bg-[#647179] -->

      <div class="border border-border rounded-3xl overflow-hidden">
        <div
          class="grid grid-cols-12 bg-surface rounded-b-4xl border-b border-border"
        >
          <div class="p-8 md:p-16 col-span-12 xl:col-span-5">
            <p class="text-pretty text-lg font-medium text-fg">
              {{ $t("about.approach.highlight") }}
            </p>

            <h2 class="max-w-9xl font-notch text-3xl my-5">
              {{ $t("about.approach.title") }}
            </h2>

            <p class="max-w-150 mt-5">
              {{ $t("about.approach.description") }}
            </p>
          </div>

          <div
            class="col-span-12 xl:col-span-7 pointer-events-none select-none px-10 py-13 flex items-center justify-center [--dark:var(--ui-text)] [--light:var(--ui-bg)] [--line:var(--ui-text)]"
          >
            <AppEcosystemDesign class="h-auto w-auto" />
          </div>
        </div>

        <div class="border- border-border py-12 lg:py- px-8 md:p-12">
          <h3 class="font-bold mb-2 text-2xl">
            {{ $t("about.approach.example.title") }}
          </h3>
          <p class="font- text-2xl">
            <span class="lg:max-w-6xl block leading-[1.2]">
              {{ $t("about.approach.example.description") }}
            </span>
          </p>
        </div>
      </div>
    </UContainer>
  </section>

  <section class="pt-12 lg:pt-24">
    <UContainer>
      <!-- <h2 class="max-w-9xl font-notch text-3xl my-5 mx-5">
        {{ $t("about.progress.title") }}
      </h2> -->

      <div class="border border-border rounded-3xl overflow-hidden">
        <div class="bg-surface border-b border-border rounded-3xl">
          <h2
            class="max-w-9xl font-notch text-3xl py-5 px-8 rounded-b-3xl border-b border-border"
          >
            {{ $t("about.progress.title") }}
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-b-3xl">
            <div class="p-8 rounded- max-md:border-b border-border">
              <h3 class="mb-2 text-xl">
                {{ $t("about.progress.items.published.title") }}
              </h3>
              <p>
                {{ $t("about.progress.items.published.description") }}
              </p>
            </div>

            <div class="p-8 rounded-3xl">
              <h3 class="mb-2 text-xl">
                {{ $t("about.progress.items.authen.title") }}
              </h3>
              <p>
                {{ $t("about.progress.items.authen.description") }}
              </p>

              <NuxtLink
                :to="$localePath({ name: 'authen' })"
                class="arrow-link group mt-3"
              >
                {{ $t("about.progress.items.authen.action") }}

                <UIcon
                  :name="'i-lucide-arrow-right'"
                  class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-12 gap-5 rounded-3xl p-10">
          <div class="grid-cols-2 md:col-span-8">
            <h3 class="mb-2 text-xl">
              {{ $t("about.journal.title") }}
            </h3>
            <p>
              {{ $t("about.journal.description") }}
            </p>
          </div>

          <div class="grid-cols-2 md:col-span-4 flex md:justify-end relative">
            <div>
              <UButton
                :to="$localePath({ name: 'inside-opensya' })"
                rel="noopener noreferrer"
                variant="solid"
                color="neutral"
                size="3xl"
                class="rounded-4xl ml-auto"
              >
                <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
                {{ $t("about.journal.action") }}
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </UContainer>
  </section>

  <section class="py-12 lg:py-24 bg-">
    <UContainer class="max-w-5xl">
      <h2 class="max-w-9xl font-notch text-3xl my-5 mx-5">
        {{ $t("about.faq.title") }}
      </h2>

      <UAccordion
        trailing-icon="i-lucide-plus"
        :items="faq"
        :ui="{
          trailingIcon: 'group-data-[state=open]:rotate-45',
          label: 'text-xl',
          body: 'text-lg',
          item: 'border-b-0 bg-surface px-6 py-4 not-last:mb-3 rounded-xl',
        }"
      />
    </UContainer>
  </section>
</template>
