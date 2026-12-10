<script lang="ts" setup>
import type { FooterColumn } from "@nuxt/ui";

const route = useRoute();
const localePath = useLocalePath();
const { t } = useI18n();

const columns = computed(() => {
  const columns: FooterColumn[] = [
    {
      label: $t("footer.projects"),
      children: [
        {
          to: "https://persistence.opensya.com/",
          target: "_blank",
          label: $t(`home.projects.items.persistence.name`),
        },
        {
          to: localePath({ name: "authen" }),
          target: "_self",
          label: $t(`home.projects.items.authen.name`),
        },
      ],
    },

    {
      label: $t("footer.tools"),
      children: [
        {
          key: "runable",
          to: "https://runablejs.com",
        },
        {
          key: "epizod",
          to: "https://github.com/domutala/epizod",
        },
        {
          key: "syt",
          to: "https://github.com/domutala/syt",
        },
        {
          key: "vContent",
          to: "https://github.com/domutala/v-content",
        },
      ].map((tool) => {
        return {
          ...tool,
          value: tool.key,
          target: "_blank",
          label: $t(`home.developerTools.items.${tool.key}.name`),
        };
      }),
    },

    {
      label: $t("footer.ressourcies"),
      children: [
        {
          label: $t("insideOpensya.header.title"),
          to: localePath({ name: "inside-opensya" }),
        },

        {
          label: $t("about.header.title"),
          to: localePath({ name: "about" }),
        },

        {
          label: $t("blog.header.title"),
          to: localePath({ name: "blog" }),
        },
      ],
    },
    {
      label: $t("footer.company"),
      children: [
        {
          label: $t("leadership.header.title"),
          to: localePath({ name: "leadership" }),
        },
        {
          label: $t("vision.title"),
          to: localePath({ name: "vision" }),
        },
        {
          label: $t("investors.hero.eyebrow"),
          to: localePath({ name: "investors" }),
        },
      ],
    },
  ];

  return columns;
});

const year = new Date().getFullYear();
const email = computed(() => t("project.contactHref").replace("mailto:", ""));
const logo = ref<HTMLDivElement | null>(null);

let observer: IntersectionObserver | undefined;

onMounted(() => {
  const element = logo.value;
  if (!element) return;

  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;

      element.dataset.revealed = "true";
      // observer?.disconnect();
    },
    { threshold: 0.7 },
  );

  observer.observe(element);
});

onUnmounted(() => observer?.disconnect());

watch(
  () => route.path,
  () => {
    if (!logo.value) return;

    logo.value.dataset.revealed = "false";
  },
);
</script>

<template>
  <footer class="border- border-default bg-surface relative mt-30">
    <svg
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 -translate-y-full h-auto w-full"
      fill="none"
      focusable="false"
      preserveAspectRatio="none"
      role="presentation"
      viewBox="0 0 1441 97"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M0 97V50.5L1441 0V97H0Z" class="fill-surface"></path>
    </svg>

    <UContainer class="pt-20 pb-10 sm:pt-28">
      <div class="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
        <div class="max-w-sm">
          <NuxtLink
            :to="localePath('/')"
            class="flex items-end gap-1.5 w-max select-none"
            :aria-label="$t('footer.homeLabel')"
          >
            <AppLogo class="h-16 w-16" aria-hidden="true" />

            <!-- <span class="font-notch font-semibold leading-[1.1] text-2xl">
              Opensya
            </span> -->
          </NuxtLink>

          <!-- <p class="mt-6 font-notch text-2xl leading-snug">
            {{ $t("footer.mission") }}
          </p> -->

          <!-- <p class="mt-5 text-sm text-muted">
            {{ $t("footer.status") }}
          </p> -->
        </div>

        <!-- Colonnes de navigation -->
        <nav
          :aria-label="$t('footer.navLabel')"
          class="grid gap-x-12 gap-y-12 grid-cols-2 sm:grid-cols-4"
        >
          <div v-for="(column, index) in columns" :key="index">
            <h3 data-slot="label" class="text-sm font-semibold">
              {{ column.label }}
            </h3>

            <ul class="mt-5 space-y-3">
              <li v-for="(child, key) in column.children" :key v-bind="child">
                <NuxtLink
                  :to="child.to"
                  class="inline-flex items-center gap-1 transition-colors text-muted hover:text-primary w-max"
                >
                  {{ child.label }}

                  <UIcon
                    v-if="child.target === '_blank'"
                    name="i-lucide-arrow-up-right"
                    class="size-3.5 text-muted"
                    aria-hidden="true"
                  />
                </NuxtLink>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </UContainer>

    <!-- Barre du bas -->
    <UContainer class="relative z-12 mt-16">
      <div
        class="flex gap-4 border-t border-default pt-6 text-sm text-muted sm:mt-20 items-center justify-between"
      >
        <p>© {{ year }} Opensya. {{ $t("footer.rights") }}</p>

        <div class="flex items-center gap-2">
          <UColorModeButton
            v-if="!$colorMode.forced"
            variant="soft"
            class="rounded-4xl"
            size="lg"
          />
          <AppLanguage />
        </div>
      </div>
    </UContainer>

    <div ref="logo" class="logo-reveal w-full overflow-hidden relative px-5">
      <div
        role="img"
        aria-label="Opensya"
        class="relative isolate aspect-1610/379 w-full bg-linear-to-r from-cyan-400 via-primary to-violet-500 mask-[url('/icons/opensya.svg')] mask-contain mask-center mask-no-repeat"
      >
        <!--  -->
        <div
          aria-hidden="true"
          class="logo-grain pointer-events-none absolute inset-0 opacity-40 mix-blend-soft-light"
        ></div>
      </div>

      <div
        class="absolute inset-0 bg-linear-to-t to-20% from-default to-transparent"
      ></div>
    </div>
  </footer>
</template>

<style scoped>
.logo-grain {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type='discrete' tableValues='0 1'/%3E%3CfeFuncG type='discrete' tableValues='0 1'/%3E%3CfeFuncB type='discrete' tableValues='0 1'/%3E%3CfeFuncA type='linear' slope='0' intercept='1'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23grain)'/%3E%3C/svg%3E");
  background-size: 160px 160px;
}

@media (prefers-reduced-motion: no-preference) {
  .logo-reveal {
    mask-image: linear-gradient(to right, #000 45%, transparent 55%);
    mask-size: 250% 100%;
    mask-position: right center;
    mask-repeat: no-repeat;
    transition: mask-position 1.1s ease-out;
  }

  .logo-reveal[data-revealed="true"] {
    mask-position: left center;
  }
}
</style>
