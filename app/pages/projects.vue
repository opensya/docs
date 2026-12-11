<script lang="ts" setup>
definePageMeta({
  colorMode: "light",
  i18n: {
    paths: {
      en: "/projects",
      fr: "/projets",
      pt: "/projetos",
    },
  },
});

const localePath = useLocalePath();

const projects = [
  {
    key: "persistence",
    url: "https://persistence.opensya.com",
    target: "_blank",
  },
  {
    key: "unvite",
    url: "https://github.com/opensya/unvite",
    target: "_blank",
  },
  {
    key: "authen",
    url: localePath({ name: "authen" }),
    target: "_self",
  },
] as const;

const tools = computed(() => {
  return [
    {
      key: "runable",
      url: "https://runablejs.com",
    },

    {
      key: "oruntime",
      url: "https://oruntime.opensya.com",
    },
    {
      key: "epizod",
      url: "https://github.com/domutala/epizod",
    },
    {
      key: "syt",
      url: "https://github.com/domutala/syt",
    },
    {
      key: "vContent",
      url: "https://github.com/domutala/v-content",
    },
  ].map((tool) => {
    return {
      ...tool,
      value: tool.key,
      label: $t(`home.developerTools.items.${tool.key}.name`),
    };
  });
});
</script>

<style scoped>
.grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='discrete' tableValues='0 1'/%3E%3CfeFuncG type='discrete' tableValues='0 1'/%3E%3CfeFuncB type='discrete' tableValues='0 1'/%3E%3CfeFuncA type='linear' slope='0' intercept='1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23grain)'/%3E%3C/svg%3E");
  background-size: 160px 160px;
}
</style>

<template>
  <section class="relative lg:h-screen flex flex-col overflow-hidden">
    <div
      class="absolute inset-0 bg-linear-to-br from-default to-accented"
    ></div>

    <div
      class="absolute inset-0 bg-linear-to-tr from-default via-primary-100 to-primary-200"
    >
      <div
        aria-hidden="true"
        class="grain pointer-events-none absolute inset-0 opacity- mix-blend-soft-light"
      ></div>
    </div>

    <!-- <AppPulse class="w-full h-full absolute inset-0" /> -->

    <div
      class="relative mt-24 md:mt-40 flex flex-col justify-start text- h-full"
    >
      <UContainer class="relative mb-auto md:-rotate-4">
        <!-- <h1 class="max-w-9xl font-notch text-hero-sm mt-auto">
          {{ $t("home.hero.title") }}
        </h1> -->

        <div class="flex flex-col lg:items-center">
          <h1 class="max-w-4xl font-notch lg:mt-24 lg:text-right">
            <!-- text-3xl md:text-6xl  -->
            {{ $t("projects.hero.title") }}
          </h1>
          <p class="max-w-150 mt-5 lg:text-right">
            {{ $t("projects.hero.description") }}
          </p>

          <div>
            <UButton
              href="https://github.com/orgs/opensya/repositories"
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              color="neutral"
              size="3xl"
              class="font-normal group rounded-4xl mt-5"
              icon="i-simple-icons-github"
            >
              <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
              {{ $t("projects.hero.primaryAction") }}

              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </UButton>
          </div>
        </div>
      </UContainer>

      <section class="mt-10 relative z-51 mb-16 bg-">
        <div
          class="bg-surface h-200 inset-0 -rotate-3 absolute w-[300%] top-0 left-1/2 -translate-x-1/2"
        ></div>

        <div class="bg-surface -rotate-3 relative py-5">
          <UContainer class="relative">
            <!-- <h1 class="max-w-9xl font-notch text-hero-sm mt-auto">
          {{ $t("home.hero.title") }}
        </h1> -->

            <div class="flex flex-wrap gap-3">
              <UButton
                :to="$localePath({ name: 'inside-opensya' })"
                variant="soft"
                color="neutral"
                size="3xl"
                class="font-normal rounded-4xl"
              >
                {{ $t("home.hero.secondaryAction") }}
              </UButton>
            </div>
          </UContainer>
        </div>
      </section>
    </div>
  </section>

  <!-- Projets -->
  <section
    id="projects"
    data-slot="projects"
    aria-labelledby="projects-title"
    class="relative py-16 sm:py-24 bg-surface mb-30"
  >
    <svg
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 translate-y-[calc(100%-5px)] rotate-180 z-50 h-auto w-full"
      fill="none"
      focusable="false"
      preserveAspectRatio="none"
      role="presentation"
      viewBox="0 0 1441 97"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 97V50.5L1441 0V97H0Z" class="fill-surfbg-surface"></path>
    </svg>

    <UContainer>
      <header data-slot="header" class="mb-8 max-w-3xl space-y-4 sm:mb-12">
        <h2 id="projects-title" class="font-notch-title text-h2 text-fg">
          {{ $t("home.projects.title") }}
        </h2>

        <p class="text-pretty text-lg font-medium text-fg">
          {{ $t("home.projects.lead") }}
        </p>

        <p
          class="max-w-2xl text-pretty text-body text-ink-600 dark:text-fg-muted"
        >
          {{ $t("home.projects.description") }}
        </p>
      </header>

      <div data-slot="grid" class="grid gap-4 md:grid-cols-3 md:gap-4 group">
        <AppFrame
          v-for="project in projects"
          :key="project.key"
          tag="article"
          data-slot="project"
          class="relative group flex h-full flex-col border border-border rounded-2xl group-hover:opacity-30 hover:opacity-100 hover:bg-accented/15 shadow-xs"
        >
          <NuxtLink
            :to="project.url"
            :target="project.target"
            class="absolute inset-0"
          >
          </NuxtLink>

          <div
            class="flex-1 space-y-4 p-6 sm:p-8 bg- rounded- border-b border-border pointer-events-none"
          >
            <h3 class="font-display text-h3 text-fg">
              {{ $t(`home.projects.items.${project.key}.name`) }}
            </h3>

            <p class="text-pretty text-lg font-medium text-fg">
              {{ $t(`home.projects.items.${project.key}.tagline`) }}
            </p>

            <p class="text-pretty text-body text-fg opacity-75">
              {{ $t(`home.projects.items.${project.key}.description`) }}
            </p>
          </div>

          <!-- <div class="px-6 sm:px-8 py-4 mt-auto pointer-events-none">
              <NuxtLink
                :to="project.url"
                :target="project.target"
                class="arrow-link pointer-events-auto text-white"
              >
                <span class="truncate text-wrap">
                  {{ $t(`home.projects.items.${project.key}.action`) }}
                </span>
              </NuxtLink>
            </div> -->

          <UIcon
            :name="
              project.target === '_blank'
                ? 'i-lucide-arrow-up-right'
                : 'i-lucide-arrow-right'
            "
            class="absolute top-5 right-5 size-4 transition-transform group-hover:text-primary group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </AppFrame>
      </div>
    </UContainer>
  </section>

  <!-- Outils développeurs -->
  <section id="developer-tools" class="py-24">
    <UContainer>
      <div class="max-w-2xl">
        <!-- <p class="section-eyebrow">{{ $t("home.tools.eyebrow") }}</p> -->

        <h2 class="mt-4 text-4xl font-notch">
          {{ $t("home.developerTools.title") }}
        </h2>

        <p class="mt-5 text-lg font-light">
          {{ $t("home.developerTools.description") }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-8">
        <AppFrame
          v-for="{ key, label, url } in tools"
          :key="key"
          class="relative group rounded-xl p-5 md:p-8 hover:bg-accented/50"
        >
          <UIcon
            name="i-lucide-arrow-up-right"
            class="absolute top-5 right-5 size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            aria-hidden="true"
          />

          <a
            :href="url"
            class="arrow-link mt-5 absolute inset-0"
            target="_blank"
            rel="noopener noreferrer"
          >
          </a>

          <div class="pointer-events-none group relative flex flex-col h-full">
            <h3 class="font-notch text-2xl">
              {{ label }}
              <!-- {{ $t(`home.projects.items.${key}.name`) }} -->
            </h3>
            <p class="text-sm text-muted">
              {{ $t(`home.developerTools.items.${key}.category`) }}
            </p>

            <div class="mt-5"></div>

            <i18n-t
              v-if="key === 'runable'"
              keypath="home.developerTools.items.runable.description"
              scope="global"
              tag="p"
            >
              <template #vueLink>
                <a
                  href="https://vuejs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="underline underline-offset-2 mr-1"
                >
                  Vue.js
                </a>
              </template>
            </i18n-t>

            <p v-else>
              {{ $t(`home.developerTools.items.${key}.description`) }}
            </p>

            <!-- <p class="mt-5">
              {{ $t(`home.developerTools.items.${key}.description`) }}
            </p> -->

            <div class="mt-auto">
              <a
                :href="url"
                class="arrow-link mt-5 pointer-events-auto"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ $t(`home.developerTools.items.${key}.action`) }}
              </a>
            </div>
          </div>
        </AppFrame>
      </div>
    </UContainer>
  </section>

  <Section class="relative py-36">
    <AppPulse class="w-full h-full absolute inset-0" />

    <div
      class="absolute inset-0 bg-linear-to-b from-default via-transparent to-default"
    ></div>

    <UContainer>
      <div class="mt-6 relative">
        <div class="max-w-3xl mx-auto text-center">
          <p class="section-eyebrow">{{ $t("home.contribute.eyebrow") }}</p>

          <h2 class="mt-4 text-4xl font-notch text-primary">
            {{ $t("home.contribute.title") }}
          </h2>

          <p class="mt-5 text-lg font-light">
            {{ $t("home.contribute.description") }}
          </p>

          <div class="mt-8 flex justify-center gap-3">
            <UButton
              href="https://github.com/orgs/opensya/discussions"
              target="_blank"
              size="2xl"
              class="font-normal"
              color="neutral"
            >
              {{ $t("home.contribute.action") }}
            </UButton>
          </div>
        </div>
      </div>
    </UContainer>
  </Section>
</template>
