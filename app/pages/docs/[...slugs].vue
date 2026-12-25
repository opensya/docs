<script lang="ts" setup>
import type { PageCollections } from "@nuxt/content";
import type { Collections, UnviteDocsCollectionItem } from "@nuxt/content";
import { findPageHeadline } from "@nuxt/content/utils";
import { withoutTrailingSlash } from "ufo";

import { sources } from "~~/content/utils";

const { locale } = useI18n();
const routePath = computed(() => {
  return withoutTrailingSlash(route.path).replace(
    new RegExp(`^\/${locale.value}`),
    "",
  );
});
const route = useRoute();

const collectionSource = computed(() => {
  const source = Object.entries(sources).find(([key, source]) =>
    routePath.value.startsWith(source.prefix),
  );

  if (source)
    return { key: source[0] as keyof PageCollections, value: source[1] };
});

if (!collectionSource.value) {
  throw createError({ status: 404, statusText: "Page not found", fatal: true });
}

const { data: navigation } = await useAsyncData(
  route.path,
  () => {
    return queryCollectionNavigation(collectionSource.value!.key);
  },
  { watch: [routePath] },
);

const { data: page } = await useAsyncData(
  `query-collections:${routePath.value}`,
  () => {
    return useQueryCollection<UnviteDocsCollectionItem>(routePath, {
      useLocale: false,
      collection: collectionSource.value!.key,
    })();
  },
  { watch: [routePath] },
);

if (!page.value) {
  throw createError({ status: 404, statusText: "Page not found", fatal: true });
}

const { data: surround } = await useAsyncData(
  `query-collections-surround:${routePath.value}`,
  () => {
    return useqSeryCollectionItemSurroundings(routePath, {
      useLocale: false,
      collection: collectionSource.value!.key,
    })();
  },
  { watch: [routePath] },
);

const headline = computed(() =>
  findPageHeadline(navigation?.value, page.value?.path),
);
</script>

<template>
  <UPage
    v-if="page"
    :key="routePath"
    :ui="{
      center: 'lg:max-w-3xl mx-auto',
      right: 'lg:mt-16 max-lg:hidden',
    }"
  >
    <div
      class="sticky lg:hidden top-(--ui-header-height) z-10 bg-default/20 backdrop-blur-3xl -mx-4 px-4 sm:px-6 sm:-mx-6 flex flex-col overflow-y-auto max-h-[calc(100vh-var(--ui-header-height))] order-first"
    >
      <div class="flex items-center gap-5 py-3">
        <UDrawer
          :ui="{
            content: 'w-60 max-w-3/4 rounded-none',
          }"
          direction="left"
          :handle="false"
        >
          <UButton
            variant="ghost"
            color="neutral"
            icon="i-lucide:text-align-start"
          >
            Menu
          </UButton>

          <template #body>
            <UContentNavigation
              ighlight
              highlight-color="neutral"
              color="neutral"
              class="content-navigation"
              variant="link"
              :collapsible="false"
              :navigation="navigation?.at(0)?.children?.at(0)?.children"
              :ui="{
                linkLeadingIcon: 'size-4',
                listWithChildren: '-ms-1.5 border-s-0',
              }"
            />
          </template>
        </UDrawer>
      </div>
    </div>

    <div class="lg:mt-24 mt-16"></div>

    <UPageHeader
      v-if="collectionSource?.value.prefix !== $route.path"
      :title="page.title"
      :description="page.description"
      :headline="headline"
      class="border-b-0 [&>role=tabpanel]:bg-green-500!"
    >
      <template #links>
        <!-- <UButton
          v-for="(link, index) in page.links"
          :key="index"
          v-bind="link"
        /> -->

        <PageHeaderLinks />
      </template>
    </UPageHeader>

    <UPageBody>
      <ContentRenderer v-if="page" :value="page" />

      <div
        v-if="surround?.some((v) => v !== null)"
        class="rounded-lg bg-muted p-1 border border-default flex items-center h-20 gap-1"
      >
        <UButton
          v-if="surround?.at(0)"
          class="h-full"
          variant="ghost"
          color="neutral"
          icon="i-lucide-chevron-left"
          :to="surround?.at(0)?.path"
        >
          Previous
        </UButton>
        <UButton
          v-if="surround?.at(1)"
          class="h-full justify-end bg-white text-neutral-900 ring-1 ring-neutral-950/10 hover:bg-neutral-50 dark:bg-neutral-950 dark:text-neutral-100 dark:ring-white/10 dark:hover:bg-neutral-900"
          color="neutral"
          variant="ghost"
          trailing-icon="i-lucide-chevron-right"
          block
          :ui="{ trailingIcon: 'ms-[unset]' }"
          :to="surround?.at(1)?.path"
        >
          <div class="text-right mr-5 max-w-md">
            <p class="font-bold">
              {{ surround?.at(1)?.title }}
            </p>
            <p v-if="surround.at(1)?.description" class="line-clamp-1">
              {{ surround.at(1)?.description }}
            </p>
          </div>

          Next
        </UButton>
      </div>

      <!-- <UContentSurround :surround="surround" /> -->
    </UPageBody>

    <template #right>
      <UContentToc
        v-if="page?.body?.toc?.links?.length"
        :links="page.body?.toc?.links"
        highlight
        color="neutral"
        highlight-variant="circuit"
      >
      </UContentToc>
    </template>
  </UPage>
</template>
