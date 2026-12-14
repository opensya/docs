<script setup lang="ts">
useSeoMeta({
  ogTitle: "Opensya",
  ogDescription: $t("home.hero.title"),
  twitterCard: "summary",
});

definePageMeta({ colorMode: "dark" });

const localePath = useLocalePath();

const projects = [
  {
    key: "persistence",
    url: "https://persistence.opensya.com/",
    target: "_blank",
  },
  {
    key: "unvite",
    url: "https://github.com/opensya/unvite",
    target: "_blank",
  },
  {
    key: "authen",
    url: "https://github.com/opensya/authen", // localePath({ name: "authen" }),
    target: "_blank",
  },
] as const;

const tools = [
  {
    key: "runable",
    url: "https://runablejs.com",
  },

  {
    key: "oruntime",
    url: "https://oruntime.opensya.com",
  },

  // {
  //   key: "persistence",
  //   url: "https://persistence.opensya.com/",
  // },
  {
    key: "epizod",
    url: "https://github.com/domutala/epizod",
  },
  {
    key: "syt",
    url: "https://github.com/domutala/syt",
  },
  // {
  //   key: "vContent",
  //   url: "https://github.com/domutala/v-content",
  // },
];

const toolItems = tools.map((tool) => ({
  ...tool,
  value: tool.key,
  label: $t(`home.developerTools.items.${tool.key}.name`),
}));

const currentItem = ref(2);
</script>

<style scoped>
.grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='discrete' tableValues='0 1'/%3E%3CfeFuncG type='discrete' tableValues='0 1'/%3E%3CfeFuncB type='discrete' tableValues='0 1'/%3E%3CfeFuncA type='linear' slope='0' intercept='1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23grain)'/%3E%3C/svg%3E");
  background-size: 160px 160px;
}
</style>
<template>
  <main id="top">
    <!-- Hero -->
    <!-- <AppScrollShrinkContainer
      :scroll-distance="400"
      class="relative border-b border-border"
    >
    </AppScrollShrinkContainer> -->

    <section
      class="relative lg:h-screen flex flex-col justify- overflow-hidden border-b- border-border text-"
    >
      <!-- <img
          src="/images/n1.gif"
          alt=""
          class="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-full w-full object-cover object-center"
        /> -->

      <!-- <div
          class="absolute inset-0 backdrop-blur-xl bg-radial-[at_25%_25%] from-ink-50/80 to-ink-200/80"
        ></div> -->

      <!-- <div
        class="absolute inset-0 bg-linear-to-b from-transparent lg:from-default via-transparent to-default"
      ></div> -->

      <!-- <div
        class="absolute inset-0 bg-linear-to-br from-default to-accented"
      ></div> -->

      <!-- <div
        class="absolute inset-0 bg-linear-to-tr from-cyan-400 via-primary to-violet-500"
      ></div>

      <div
        class="absolute inset-0 bg-linear-to-tr from-violet-300 via-primary-100 to-primary-200"
      ></div> -->

      <div
        class="absolute inset-0 bg-linear-to-br from-bg to-neutral-300 dark:to-neutral-800"
      >
        <div
          aria-hidden="true"
          class="grain pointer-events-none absolute inset-0 opacity-20 mix-blend-soft-light"
        ></div>
      </div>

      <!-- <AppPulse class="w-full h-full absolute inset-0" />

      <div
        class="absolute inset-0 bg-linear-to-b from-bg lg:from-bg via-transparent to-bg"
      ></div> -->

      <div
        class="relative mt-24 md:mt-40 flex flex-col justify-start text- h-full"
      >
        <UContainer
          class="relative mb-auto sm:-rotate-4 flex flex-col gap-5 max-w-4xl"
        >
          <!-- <h1 class="max-w-9xl font-notch text-hero-sm mt-auto">
          {{ $t("home.hero.title") }}
        </h1> -->

          <h1 class="max-w-4xl font-notch lg:mt-24 lg:ml- lg:text-">
            <!-- text-3xl md:text-6xl  -->
            {{ $t("home.hero.title") }}
          </h1>

          <div class="max-lg:order-3">
            <UButton
              :to="$localePath({ name: 'projects' })"
              rel="noopener noreferrer"
              variant="solid"
              color="primary"
              size="3xl"
              class="font-normal group rounded-4xl"
            >
              <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
              {{ $t("home.hero.primaryAction") }}

              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </UButton>
          </div>

          <p class="max-w-150 text- lg:ml-auto lg:text-right">
            {{ $t("home.hero.description") }}
          </p>
        </UContainer>

        <section class="mt-10 relative z-51 mb-16 bg-">
          <div
            class="bg-default h-200 inset-0 -rotate-3 absolute w-[300%] top-0 left-1/2 -translate-x-1/2"
          ></div>

          <div class="-rotate-3 relative py-5">
            <UContainer class="relative">
              <!-- <h1 class="max-w-9xl font-notch text-hero-sm mt-auto">
          {{ $t("home.hero.title") }}
        </h1> -->

              <div class="flex flex-wrap gap-3">
                <UButton
                  href="https://github.com/orgs/opensya"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="soft"
                  color="neutral"
                  size="3xl"
                  class="font-normal group rounded-4xl"
                  icon="i-simple-icons-github"
                >
                  Github
                  <!-- {{ $t("home.hero.primaryAction") }}

                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  /> -->
                </UButton>

                <UButton
                  :to="$localePath({ name: 'inside-opensya' })"
                  variant="soft"
                  color="neutral"
                  size="3xl"
                  class="group font-normal rounded-4xl"
                >
                  {{ $t("home.hero.secondaryAction") }}

                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </UButton>
              </div>
            </UContainer>
          </div>
        </section>
      </div>
    </section>

    <section class="relative hidden md:min-h- bg- text- border- border-default">
      <div
        class="py-40 mt-5 relative h-[calc(100vh-40px)] flex flex-col justify-center bg-primary-700 mx-5 rounded-[4.3rem] ring ring-default overflow-hidden"
      >
        <img
          src="/images/n1.gif"
          alt=""
          class="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 h-full w-full object-cover object-center"
        />

        <div
          class="absolute inset-0 backdrop-blur-xl bg-radial-[at_25%_25%] from-ink-50/80 to-ink-200/80"
        ></div>

        <UContainer
          class="relative py-30 flex flex-col items-center text-center"
        >
          <h1 class="max-w-9xl font-notch text-hero-sm">
            {{ $t("home.hero.title") }}
            <!-- {{ $t("home.mission.highlight") }} -->
          </h1>
          <p class="max-w-150 mt-5">
            {{ $t("home.hero.description") }}
          </p>

          <div class="mt-20 flex flex-wrap gap-3">
            <UButton
              to="mailto:ibntalla@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              color="neutral"
              class="px-5 py-4"
              size="xl"
            >
              <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
              {{ $t("home.hero.primaryAction") }}
            </UButton>

            <UButton
              :to="
                $localePath({
                  name: 'slug',
                  params: { slug: $t('home.hero.manisfestPathCode') },
                })
              "
              size="xl"
              variant="ghost"
              color="neutral"
              class="px-5 py-4"
            >
              {{ $t("home.hero.secondaryAction") }}
            </UButton>
          </div>
        </UContainer>
      </div>
    </section>

    <!-- Projets -->
    <section
      id="projects"
      data-slot="projects"
      aria-labelledby="projects-title"
      class="bg-bg lg:pt-24 relative mb-30"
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
        <path d="M0 97V50.5L1441 0V97H0Z" class="fill-bg"></path>
      </svg>

      <UContainer class="relative z-51">
        <header
          data-slot="header"
          class="mb-8 max-w-3xl space-y-4 sm:mb-12 text-right ml-auto flex flex-col items-end"
        >
          <h2 id="projects-title" class="font-notch-title text-h2 text-primary">
            {{ $t("home.projects.title") }}
          </h2>

          <p class="text-pretty text-lg font-medium text-fg">
            {{ $t("home.projects.lead") }}
          </p>

          <p class="max-w-2xl text-pretty text-body">
            {{ $t("home.projects.description") }}
          </p>
        </header>

        <div
          data-slot="grid"
          class="grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-4 group"
        >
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
              <h3 class="font-display text-h3 text-primary">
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

        <div
          class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-8 w-full"
        >
          <AppFrame
            v-for="{ key, label, url } in toolItems"
            :key="key"
            class="relative group rounded-xl p-5 md:p-8 hover:bg-accented/15"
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

            <div class="pointer-events-none group relative flex flex-col">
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

              <!-- <div class="mt-auto">
                <a
                  :href="url"
                  class="arrow-link mt-5 pointer-events-auto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ $t(`home.developerTools.items.${key}.action`) }}
                </a>
              </div> -->
            </div>
          </AppFrame>
        </div>

        <div class="mt-auto pt-18 px-5 flex flex-wrap justify-center gap-3">
          <UButton
            :to="$localePath({ name: 'projects' })"
            rel="noopener noreferrer"
            variant="solid"
            color="neutral"
            size="2xl"
            class="font-normal group rounded-4xl"
          >
            <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
            {{ $t("home.projects.primaryAction") }}

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </UButton>
        </div>
      </UContainer>
    </section>

    <section class="relative max-md:hidden">
      <AppScrollRevealText
        class="mx-auto px-4 sm:px-6 lg:px-8"
        :text="$t('forCompany.challenges.highlight')"
        :ui="{
          text: 'mx-auto text-hero-sm font-bold font-notch max-w-400 text-center relative z-15',
        }"
      >
        <template #before>
          <div class="text-center">
            <UIcon name="i-iconoir-quote-solid" class="size-16" />
          </div>
        </template>
        <template #after>
          <div class="flex items-center justify-center gap-3 mt-8">
            <img
              src="/images/domutala.jpeg"
              alt=""
              width="64"
              height="64"
              class="size-12 rounded-full"
            />
            <div>
              <div class="text-xl font-bold leading-[1.1]">Mamadou DIA</div>
              <div>Founder of Opensya</div>
            </div>
          </div>
        </template>
      </AppScrollRevealText>
    </section>
    <section class="md:hidden">
      <UContainer>
        <div class="text-center">
          <UIcon name="i-iconoir-quote-solid" class="size-16" />
        </div>

        <div class="mx-auto text-hero-sm font-bold font-notch text-center">
          <p>
            {{ $t("forCompany.challenges.highlight") }}
          </p>
        </div>

        <div class="flex items-center justify-center gap-3 mt-8">
          <img
            src="/images/domutala.jpeg"
            alt=""
            width="64"
            height="64"
            class="size-12 rounded-full transition-transform duration-500 motion-reduce:transition-none"
          />
          <div>
            <div class="text-xl font-bold leading-[1.1]">Mamadou DIA</div>
            <div>Founder of Opensya</div>
          </div>
        </div>
      </UContainer>
    </section>

    <section class="durability relative">
      <div class="py-16 relative overflow-hidden border-default">
        <!-- <div class="absolute inset-0">
          <UContainer
            class="relative h-full bg-[url('https://stackoverflow.co/img/product/data-licensing/data-licensing-hero.svg')] bg-no-repeat bg-size-[auto_100%]"
          />
        </div>
        <div
          class="absolute inset-0 bg-default/10 lg:hiddend backdrop-blur-2xl"
        /> -->

        <UContainer class="relative sm:rotate-3">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div>
              <h1
                class="font-notch leading-[1.1] text-[clamp(2rem,6.4vw,3.2rem)] max-w-xl"
              >
                {{ $t("home.durability.title") }}
              </h1>
              <div class="mt-3 gap-10 lg:grid-cols-12">
                <p class="text-xl text-muted leading-snug max-w-2xl">
                  {{ $t("home.durability.description") }}
                </p>
              </div>
            </div>

            <div class="flex lg:justify-center items-center">
              <div>
                <UButton
                  :to="$localePath({ name: 'manifesto' })"
                  color="primary"
                  class="group rounded-4xl"
                  size="2xl"
                >
                  {{ $t("home.durability.action") }}

                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </UButton>
              </div>
            </div>
          </div>
        </UContainer>
      </div>
    </section>

    <section
      id="architecture"
      data-slot="architecture"
      aria-labelledby="architecture-title"
      class="mt-24 py-24 sm:py-40 relative bg- hidden"
    >
      <!-- <svg
        aria-hidden="true"
        class="pointer-events-none absolute inset-x-0 top-0 -translate-y-full h-auto w-full"
        fill="none"
        focusable="false"
        preserveAspectRatio="none"
        role="presentation"
        viewBox="0 0 1441 97"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 97V50.5L1441 0V97H0Z" class="fill-default"></path>
      </svg> -->

      <UContainer>
        <div class="space-y-4">
          <div data-slot="content" class="text-center max-w-4xl mx-auto">
            <h2
              id="architecture-title"
              class="font-notch-title text-h2 text-fg"
            >
              {{ $t("home.architecture.title") }}
            </h2>

            <p
              class="text-pretty text-body text-ink-600 dark:text-fg-muted mt-2"
            >
              {{ $t("home.architecture.description") }}
            </p>
          </div>

          <div
            class="mt-16 grid grid-cols-1 gap-3 lg:grid-cols-2 max-w-4xl mx-auto"
          >
            <div
              v-for="index in 4"
              :key="index"
              class="p-8 bg-accented rounded-2xl"
            >
              <h3>
                {{ $t(`home.architecture.examples.${index - 1}.title`) }}
              </h3>

              <p class="mt-3">
                {{ $t(`home.architecture.examples.${index - 1}.description`) }}
              </p>
            </div>
          </div>

          <div class="mt-16 hidden grid-cols-1 gap-3 lg:grid-cols-4">
            <div
              v-for="index in 4"
              :key="index"
              class="grid"
              @click="currentItem = index"
            >
              <div
                aria-hidden="true"
                class="invisible hidden col-start-1 row-start-1 px-7 py-6 lg:block"
              >
                <p class="pb-4">
                  {{
                    $t(`home.architecture.examples.${index - 1}.description`)
                  }}
                </p>

                <div class="flex min-h-11 items-center gap-3">
                  <span class="min-w-0 flex-1 text-xl leading-[1.1]">
                    {{ $t(`home.architecture.examples.${index - 1}.title`) }}
                  </span>
                  <span class="size-11 shrink-0"></span>
                </div>
              </div>

              <div
                class="col-start-1 row-start-1 self-end rounded-lg bg- border border-border"
                :class="{
                  'rounded-[16remgg]!': currentItem !== index,
                  'bg-accented': currentItem === index,
                }"
              >
                <div
                  class="grid px-7 transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none"
                  :class="
                    currentItem === index
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  "
                  :aria-hidden="currentItem !== index"
                >
                  <div class="min-h-0 overflow-hidden">
                    <p class="pt-6">
                      {{
                        $t(
                          `home.architecture.examples.${index - 1}.description`,
                        )
                      }}
                    </p>
                  </div>
                </div>

                <h3
                  class="flex items-center gap-3 px-7 py-6"
                  :class="{ 'cursor-pointer': currentItem !== index }"
                >
                  <span
                    class="min-w-0 flex-1 text-xl leading-[1.1]"
                    :class="{ ' line-clamp-2': currentItem !== index }"
                  >
                    {{ $t(`home.architecture.examples.${index - 1}.title`) }}
                  </span>
                  <UIcon
                    name="i-lucide-plus"
                    class="size-8 shrink-0"
                    :class="{ invisible: currentItem === index }"
                    aria-hidden="true"
                  />
                </h3>
              </div>
            </div>
          </div>

          <div
            data-slot="example"
            class="rounded-xl p-8 mt-7 text-left border border-border bg-accented/30 hidden"
          >
            <p class="text-pretty text-lg font-light leading-relaxed text-fg">
              {{ $t("home.architecture.example") }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Outils développeurs -->
    <AppOblicContainer class="py-16 lg:py-30 bg-surface hidden" :rotate="-3">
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

        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-8">
          <AppFrame
            v-for="{ key, label, url } in toolItems"
            :key="key"
            class="relative group rounded-xl p-5 md:p-8 hover:bg-accented/15"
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

            <div class="pointer-events-none group relative flex flex-col">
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

              <!-- <div class="mt-auto">
                <a
                  :href="url"
                  class="arrow-link mt-5 pointer-events-auto"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ $t(`home.developerTools.items.${key}.action`) }}
                </a>
              </div> -->
            </div>
          </AppFrame>
        </div>

        <div class="mt-auto pt-8 flex flex-wrap justify-end gap-3">
          <UButton
            :to="$localePath({ name: 'projects', hash: '#developer-tools' })"
            rel="noopener noreferrer"
            variant="solid"
            color="neutral"
            size="2xl"
            class="font-normal group rounded-4xl"
          >
            <!-- <UIcon name="i-lucide-message-circle-check" class="size-4" /> -->
            {{ $t("home.developerTools.primaryAction") }}

            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </UButton>
        </div>
      </UContainer>
    </AppOblicContainer>

    <!-- <div class="relative h-70">
      <AppPulse class="w-full h-full absolute inset-0" />

      <div
        class="absolute inset-0 bg-linear-to-b from-default via-transparent to-default"
      ></div>
    </div> -->

    <!-- Notre approche -->
    <section class="pt-24 sm:pt-32 hidden">
      <UContainer>
        <div class="max-w-2xl">
          <p class="section-eyebrow">{{ $t("home.approach.eyebrow") }}</p>

          <h2 class="mt-4 text-4xl font-notch">
            {{ $t("home.approach.title") }}
          </h2>

          <p class="mt-5 text-lg font-light">
            {{ $t("home.approach.description") }}
          </p>
        </div>

        <div class="mt-16 grid grid-cols-1 gap-3 md:grid-cols-3">
          <article
            v-for="item in ['open', 'modular', 'sustainable']"
            :key="item"
            class="rounded-2xl bg-accented p-6 sm:p-8"
          >
            <h3 class="font-notch text-xl">
              {{ $t(`home.approach.items.${item}.title`) }}
            </h3>

            <p class="mt-2.5 text-muted">
              {{ $t(`home.approach.items.${item}.description`) }}
            </p>
          </article>
        </div>
      </UContainer>
    </section>

    <section class="relative max-sm:hidden">
      <AppScrollRevealText
        class="mx-auto px-4 sm:px-6 lg:px-8"
        :text="$t('home.contribute.highlight')"
        :ui="{
          text: 'mx-auto text-hero font-bold font-notch max-w-350 text-center relative z-15',
        }"
      >
      </AppScrollRevealText>
    </section>

    <section class="mb-24">
      <UContainer class="mt-6 relative">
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
              icon="i-simple-icons-github"
            >
              {{ $t("home.contribute.action") }}
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>
  </main>
</template>
