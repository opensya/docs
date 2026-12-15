<script lang="ts" setup>
import type { PageCollections } from "@nuxt/content";
import { withoutTrailingSlash } from "ufo";

import { sources } from "~~/content/utils";

definePageMeta({ layout: "tools" });

const route = useRoute();
const routePath = computed(() => withoutTrailingSlash(route.path));

const source = computed(() => {
  const source = Object.entries(sources).find(([key, source]) =>
    routePath.value.startsWith(source.prefix),
  );

  if (source) {
    return { key: source[0] as keyof PageCollections, value: source[1] };
  }
});
</script>

<template>
  <NuxtPage :key="source?.key" />
</template>
