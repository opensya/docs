<script lang="ts" setup>
import type { Collections } from "@nuxt/content";

definePageMeta({ colorMode: "light" });

const { locale } = useI18n();
const localePath = useLocalePath();
const articleIndex = "GLwW5LR4iMMpdpcL";

useSeoMeta({
  title: $t("insideOpensya.seo.title"),
  description: $t("insideOpensya.seo.description"),
  ogTitle: $t("insideOpensya.seo.title"),
  ogDescription: $t("insideOpensya.seo.description"),
});

const { data: post } = await useAsyncData(
  computed(() => `inide-opensya-featured:${articleIndex}:${locale.value}`),
  () => {
    const collection = ["content", "blog", locale.value];

    return queryCollection(collection.join("_") as keyof Collections)
      .where("index", "=", articleIndex)
      .first();
  },
);

const {
  data: notes,
  status,
  error,
} = await useAsyncData(
  "inside-opensya:notes",
  () =>
    queryCollection("insideOpensyaNotes")
      .order("date", "DESC")
      .order("id", "ASC")
      .limit(8)
      .all(),
  { default: () => [] },
);

const isMounted = ref(false);

onMounted(() => {
  isMounted.value = true;
});

const formatDate = computed(() =>
  isMounted.value ? createDateFormatter(locale.value) : undefined,
);

function getSummary(summary: string | Record<string, string>): string {
  if (typeof summary === "string") return summary;

  const language = locale.value.split("-")[0] ?? locale.value;

  return (
    summary[locale.value] ??
    summary[language] ??
    summary.en ??
    Object.values(summary)[0] ??
    ""
  );
}
</script>

<template>
  <section class="relative flex flex-col justify-center overflow-hidden">
    <div class="top-0 absolute w-full h-[80dvh]">
      <AppPulse class="w-full h-full absolute inset-0" />
      <div
        class="absolute inset-0 bg-linear-to-b from-transparent lg:from-default via-transparent to-default"
      ></div>
    </div>

    <UContainer class="relative pt-24 lg:pt-45 max-w-4xl flex flex-col gap-10">
      <div class="text-center">
        <h1 class="max-w-9xl font-notch text-5xl">
          {{ $t("insideOpensya.hero.title") }}
        </h1>
        <p class="max-w-150 mt-5 mx-auto">
          {{ $t("insideOpensya.hero.description") }}
        </p>

        <div class="mt-3">
          <a href="#last-notes" class="arrow-link group">
            {{ $t(`insideOpensya.hero.primaryAction`) }}

            <UIcon
              :name="'i-lucide-arrow-down'"
              class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </a>
        </div>
      </div>

      <article
        v-if="post"
        class="mt-14 flex h-full flex-col rounded-3xl bg-default border border-border bg- shadow-xs ring-0"
      >
        <div
          class="flex-1 space-y-4 p-6 sm:p-8 bg-surface rounded-3xl border-b border-default"
        >
          <p>
            {{ $t(`insideOpensya.featured.title`) }}
          </p>
          <p class="text-pretty text-lg font-medium text-fg">
            {{ post.title }}
          </p>

          <p
            class="text-pretty text-body text-ink-600 dark:text-fg-muted line-clamp-4"
          >
            {{ post.description }}
          </p>
        </div>

        <div class="px-6 sm:px-8 py-4 mt-auto">
          <NuxtLink
            :to="
              $localePath({
                name: 'blog-slugs',
                params: { slugs: post.path.split('/').filter(Boolean) },
              })
            "
            class="arrow-link group"
          >
            {{ $t(`insideOpensya.featured.action`) }}

            <UIcon
              :name="'i-lucide-arrow-right'"
              class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </NuxtLink>
        </div>
      </article>
    </UContainer>

    <UContainer
      id="last-notes"
      class="max-w-4xl flex flex-col gap-10 relative py-24"
    >
      <div v-if="notes.length">
        <h2 class="mb-6 font-notch text-2xl">
          {{ $t("insideOpensya.latest.title") }}
        </h2>

        <ol>
          <li v-for="note in notes" :key="note.id" class="not-last:mb-5">
            <article
              v-if="post"
              class="relative flex h-full flex-col rounded-3xl bg-surface border border-border bg- shadow-xs ring-0"
            >
              <div
                class="flex-1 space-y-4 p-6 sm:p-8 rounded-3xl border-b border-default bg-default"
              >
                <p class="text-pretty text-body line-clamp-4">
                  {{ getSummary(note.summary) }}
                </p>
              </div>

              <div v-if="note.link" class="px-6 sm:px-8 py-2 flex items-center">
                <time
                  :datetime="note.date"
                  class="text-sm tabular-nums text-muted"
                >
                  {{ formatDate?.(note.date) }}
                </time>

                <div class="mx-auto"></div>
              </div>

              <template v-if="note.link">
                <UIcon
                  v-if="note.link.type === 'external'"
                  :name="'i-lucide-arrow-up-right'"
                  class="absolute top-5 right-5 size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                />

                <a
                  v-if="note.link.type === 'external'"
                  :href="note.link.to"
                  target="_blank"
                  class="absolute inset-0 wrap-break-word underline-offset-4 hover:underline focus-visible:underline"
                >
                  <!-- {{ $t("insideOpensya.latest.action") }} -->
                </a>

                <AppRelsolvePostLink
                  v-else
                  :index="note.link"
                  is-blog
                  class="absolute inset-0 wrap-break-word underline-offset-4 hover:underline focus-visible:underline"
                >
                </AppRelsolvePostLink>
              </template>
            </article>
          </li>
        </ol>
      </div>

      <div v-else>
        <div>
          <p v-if="status === 'error'" role="alert" class="text-muted">
            {{ $t("insideOpensya.latest.error") }}
          </p>

          <p v-else-if="status === 'pending'" role="status" class="text-muted">
            {{ $t("insideOpensya.latest.loading") }}
          </p>

          <svg
            v-else-if="!notes.length"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="100 125 970 900"
            role="img"
            aria-labelledby="title"
            class="w-64 mx-auto"
          >
            <defs>
              <linearGradient id="sheet" x1="0" y1="0" x2="0.7" y2="1">
                <stop stop-color="currentColor" stop-opacity=".65" />
                <stop
                  offset=".5"
                  stop-color="currentColor"
                  stop-opacity=".24"
                />
                <stop offset="1" stop-color="currentColor" stop-opacity=".06" />
              </linearGradient>
              <linearGradient id="chart" x1="0" y1="0" x2="1" y2=".85">
                <stop stop-color="currentColor" stop-opacity=".48" />
                <stop offset="1" stop-color="currentColor" stop-opacity=".86" />
              </linearGradient>
            </defs>
            <g fill="currentColor">
              <path
                opacity=".18"
                d="M950 504c18 50 40 143 29 198-9 47-44 69-87 103-40 31-37 54-61 94-27 45-52 65-174 94-10 2-17-5-16-17l5-112 194-268z"
              />
              <path
                opacity=".36"
                d="M937 776c-36 30-66 25-79 53-12 25-9 51-35 82z"
              />
              <path
                fill="url(#sheet)"
                stroke="currentColor"
                stroke-opacity=".42"
                stroke-width="3"
                d="M310 342c-6-38 9-67 45-79l438-108c47-11 73 15 80 59l27 208c13 119-10 193-39 249-20 38-53 51-109 59-46 7-64 34-80 76-34 89-78 116-155 139l-210 53c-24 6-42-4-32-29 44-113 53-238 55-395 1-102-9-165-20-232z"
              />
              <path
                opacity=".48"
                d="M854 681c-24 32-56 42-103 49-44 7-61 33-79 76-10 26-22 47-36 66 53-41 110-94 165-143z"
              />
              <path
                opacity=".20"
                d="m843 464-105-53c22-53 79-101 139-106 32-2 61 9 82 22l-57 24z"
              />
              <path
                opacity=".29"
                d="m835 480-137-67c26-62 105-117 177-85 10 4 18 9 25 16z"
              />
              <path
                opacity=".64"
                d="m838 482 64-132 65-15c62 44 91 120 72 186-14 53-51 86-94 99l-57 18z"
              />
              <path
                fill="url(#chart)"
                stroke="currentColor"
                stroke-opacity=".3"
                stroke-width="2.5"
                d="m838 482 65-132c55 33 86 94 82 155-4 80-62 143-133 139-75-4-140-61-153-145z"
              />
              <path opacity=".43" d="m830 481-133-67-26 6c-8 23-10 49-8 75z" />
              <path opacity=".23" d="m670 420 27-6 133 67-30 3z" />
              <path opacity=".56" d="m226 788 29 16-32 47-27-17z" />
              <path
                opacity=".92"
                d="m202 821 40 23c7 4 9 9 5 16l-68 99c-4 6-9 7-15 3l-27-17c-7-4-8-11-4-18l54-99c4-8 9-10 15-7z"
              />
              <g transform="rotate(32 306 685)" fill-rule="evenodd">
                <path
                  opacity=".56"
                  d="M314 553a104 137 0 1 1 0 274 104 137 0 1 1 0-274z M308 584a71 104 0 1 0 0 208 71 104 0 1 0 0-208z"
                />
                <path
                  opacity=".78"
                  d="M302 548a101 136 0 1 1 0 272 101 136 0 1 1 0-272z M302 579a72 105 0 1 0 0 210 72 105 0 1 0 0-210z"
                />
              </g>
            </g>
          </svg>

          <!-- <p v-else-if="!notes.length" class="text-muted">
            {{ $t("insideOpensya.latest.empty") }}
          </p> -->
        </div>
      </div>
    </UContainer>
  </section>
</template>
