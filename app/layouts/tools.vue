<script lang="ts" setup>
import type { PageCollections } from "@nuxt/content";
import cloneDeep from "lodash/cloneDeep";
import { withoutTrailingSlash } from "ufo";

import AppHeader from "~/components/Header.vue";
import { sources } from "~~/content/utils";

withDefaults(
  defineProps<{ hideNavigation?: boolean; expandHeader?: boolean }>(),
  { expandHeader: true },
);

const { locale } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const routePath = computed(() => {
  return withoutTrailingSlash(route.path).replace(
    new RegExp(`^\/${locale.value}`),
    "",
  );
});

const source = computed(() => {
  const source = Object.entries(sources).find(([key, source]) =>
    routePath.value.startsWith(source.prefix),
  );

  if (source) {
    return { key: source[0] as keyof PageCollections, value: source[1] };
  }
});

const { data } = await useAsyncData(
  route.path,
  () => {
    return queryCollectionNavigation(source.value!.key);
  },
  { watch: [routePath] },
);

const { data: searchSections } = await useAsyncData(
  `${route.path}-search-sections`,
  () => {
    return queryCollectionSearchSections(source.value!.key);
  },
  { server: false, watch: [routePath] },
);

const projects = computed(() => {
  const projects = [
    "unchat",
    "runable",
    "unvite",
    "persistence",
    "oruntime",
    "epizod",
    "syt",
    "vContent",
    "authen",
  ] as const;

  return projects.map((key) => ({
    label: $t(`projects.items.${key}.name`),
    to: localePath(Projects[key].url),
    target: Projects[key].target,
  }));
});

const sidebarItems = computed(() => {
  const children = data.value?.at(0)?.children?.at(0)?.children ?? [];
  const _items = [];

  for (const _item of children) {
    const item = cloneDeep(_item);

    if (item.children) {
      item.children = item.children.map((child) => ({
        ...cloneDeep(child),
        icon: "i-lucide-dot",
      }));
    }

    _items.push(item);
  }

  return _items;
});
</script>

<template>
  <AppHeader hide-contact-bubble ping :expand="expandHeader">
    <template v-if="source" #brand>
      <div class="flex items-center gap-3">
        <NuxtLink
          :to="$localePath('/')"
          class="flex items-end gap-1.5 leading-[1.1] select-none"
          :aria-label="$t('footer.homeLabel')"
        >
          <AppLogo aria-hidden="true" class="text- h-8" />
        </NuxtLink>
        <div class="bg-accented w-0.5 h-6" />

        <NuxtLink
          :to="$localePath(source.value.prefix)"
          class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1 font-notch font-semibold leading-[1.1] text-2xl"
        >
          {{ $t(`projects.items.${source.value.i18nKey}.name`) }}
          <!-- <AppLogo class="w-auto h-6 shrink-0" /> -->
        </NuxtLink>

        <UDropdownMenu :items="projects">
          <UButton
            color="neutral"
            variant="outline"
            icon="i-lucide-chevron-down"
            size="xs"
            class="rounded-full"
          />
        </UDropdownMenu>
      </div>
    </template>

    <template #right>
      <ClientOnly>
        <UContentSearchButton :collapsed="false" class="max-xl:hidden" />
        <UContentSearchButton collapsed class="xl:hidden" />
      </ClientOnly>
    </template>
  </AppHeader>

  <ClientOnly>
    <LazyUContentSearch
      :files="searchSections"
      :navigation="data?.at(0)?.children"
    />
  </ClientOnly>

  <slot name="top" />

  <UContainer class="max-w-full">
    <UPage :ui="{ left: 'max-w-60 border-default' }">
      <template #left>
        <UPageAside
          class="pb-0 lg:ms-0 lg:ps-0"
          :ui="{
            container: 'min-h-full flex flex-col pt-',
          }"
        >
          <UContentNavigation
            ighlight
            highlight-color="neutral"
            color="neutral"
            class="content-navigation"
            variant="link"
            :collapsible="false"
            :navigation="sidebarItems"
            :ui="{
              linkLeadingIcon: 'size-4',
              listWithChildren: '-ms-1.5 border-s-0',
            }"
          />

          <template v-if="source" #bottom>
            <div class="mt-auto sticky bottom-0 z-15 bg-default py-5">
              <UButton
                color="neutral"
                variant="outline"
                :href="Projects[source.value.i18nKey as 'unvite'].github"
                target="_blank"
                icon="i-simple-icons-github"
                size="xl"
                class="rounded-4xl"
              >
                Github
              </UButton>
            </div>
          </template>
        </UPageAside>
      </template>

      <slot />
    </UPage>
  </UContainer>
</template>
