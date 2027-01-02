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

const projects = [
  "runable",
  "unvite",
  "persistence",
  "oruntime",
  "epizod",
  "syt",
  "vContent",
  "authen",
  "unchat",
] as const;
</script>

<template>
  <AppOblicContainer
    class="py-16 lg:py-30 bg-linear-to-tr from-default via-primary-100 to-primary-200"
    :rotate="5"
    side="bottom"
  >
    <template #back>
      <div
        class="absolute inset-0 bg-linear-to-tl from-default via-primary-100 to-primary-200"
      >
        <AppGrain aria-hidden="true" class="absolute inset-0" />
      </div>
    </template>

    <UContainer class="sm:-rotate-4">
      <div class="flex flex-col">
        <h1 class="max-w-4xl font-notch lg:mt-24 lg:text-right">
          <!-- text-3xl md:text-6xl  -->
          {{ $t("projects.hero.title") }}
        </h1>
        <p class="max-w-150 mt-5 lg:text-right">
          {{ $t("projects.hero.description") }}
        </p>
      </div>

      <div class="mt-auto pt-8 flex flex-wrap justify-end gap-3">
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
    </UContainer>
  </AppOblicContainer>

  <!-- Projets -->
  <section
    id="projects"
    data-slot="projects"
    aria-labelledby="projects-title"
    class="relative py-16 sm:py-24"
  >
    <UContainer>
      <div data-slot="grid" class="grid gap-4 md:grid-cols-3 md:gap-4 group">
        <AppFrame
          v-for="key in projects"
          :key="key"
          tag="article"
          data-slot="project"
          class="relative group flex h-full flex-col border border-border rounded-2xl hover:opacity-100 hover:bg-accented/50 shadow-xs"
        >
          <NuxtLink
            :to="$localePath(Projects[key].url)"
            :target="Projects[key].target"
            class="absolute inset-0"
          >
          </NuxtLink>

          <div
            class="flex-1 space-y-4 p-6 sm:p-8 bg- rounded- border-b border-border pointer-events-none"
          >
            <h3 class="font-display text-h3 text-fg">
              {{ $t(`projects.items.${key}.name`) }}
            </h3>

            <p class="text-pretty text-lg font-medium text-fg">
              {{ $t(`projects.items.${key}.tagline`) }}
            </p>

            <p class="text-pretty text-body text-fg opacity-75">
              {{ $t(`projects.items.${key}.description`) }}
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
            v-if="Projects[key].target === '_blank'"
            name="i-lucide-arrow-up-right"
            class="absolute top-5 right-5 size-4 transition-transform group-hover:text-primary group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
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
