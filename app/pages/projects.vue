<script lang="ts" setup>
definePageMeta({ colorMode: "light" });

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
          {{ $t("projects.hero.title") }}
        </h1>
        <p class="max-w-150 mt-5 text-muted">
          {{ $t("projects.hero.description") }}
        </p>
      </div>

      <div class="flex items-center">
        <div class="flex flex-wrap gap-3 lg:ml-auto">
          <UButton
            href="https://github.com/orgs/opensya/repositories"
            target="_blank"
            rel="noopener noreferrer"
            variant="soft"
            color="neutral"
            size="3xl"
            class="font-normal group rounded-4xl"
            icon="i-simple-icons-github"
          >
            <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
            {{ $t("home.hero.primaryAction") }}

            <UIcon
              name="i-lucide-arrow-up-right"
              class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </UButton>
        </div>
      </div>
    </UContainer>
  </section>

  <!-- Projets -->
  <section
    id="projects"
    data-slot="projects"
    aria-labelledby="projects-title"
    class="scroll-mt-24 py-16 sm:py-24"
  >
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

      <div data-slot="grid" class="grid gap-4 md:grid-cols-2 md:gap-4">
        <article
          v-for="project in projects"
          :key="project.key"
          data-slot="project"
          class="group flex h-full flex-col rounded-3xl border border-border bg- shadow-xs ring-0"
        >
          <div
            class="flex-1 space-y-4 p-6 sm:p-8 bg-surface rounded-3xl border-b border-default"
          >
            <h3 class="font-display text-h3 text-fg">
              {{ $t(`home.projects.items.${project.key}.name`) }}
            </h3>

            <p class="text-pretty text-lg font-medium text-fg">
              {{ $t(`home.projects.items.${project.key}.tagline`) }}
            </p>

            <p class="text-pretty text-body text-ink-600 dark:text-fg-muted">
              {{ $t(`home.projects.items.${project.key}.description`) }}
            </p>
          </div>

          <div class="px-6 sm:px-8 py-4 mt-auto">
            <NuxtLink
              :to="project.url"
              :target="project.target"
              class="arrow-link"
            >
              {{ $t(`home.projects.items.${project.key}.action`) }}

              <UIcon
                :name="
                  project.target === '_blank'
                    ? 'i-lucide-arrow-up-right'
                    : 'i-lucide-arrow-right'
                "
                class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </NuxtLink>
          </div>
        </article>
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
        <article
          v-for="{ key, label, url } in tools"
          :key="key"
          class="group bg- p-5 md:p-8 flex flex-col border border-border rounded-lg"
        >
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
              class="arrow-link mt-5"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ $t(`home.developerTools.items.${key}.action`) }}

              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </a>
          </div>
        </article>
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
