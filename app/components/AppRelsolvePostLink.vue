<script setup lang="ts">
import type {
  Collections,
  ContentBlogEnCollectionItem,
  ContentBlogFrCollectionItem,
  ContentBlogPtCollectionItem,
  ContentEnCollectionItem,
  ContentFrCollectionItem,
  ContentPtCollectionItem,
} from "@nuxt/content";
import type { RouteLocationRaw } from "vue-router";

type NoteLink =
  | { type: "page"; to: RouteLocationRaw }
  | { type: "article" | "external"; to: string };

type LinkProps = {
  to: RouteLocationRaw;
  external?: true;
};

const { locale } = useI18n();
const localePath = useLocalePath();

async function getLink(link: NoteLink): Promise<LinkProps | null> {
  if (link.type === "external") {
    return { to: link.to, external: true };
  }

  if (link.type === "article") {
    const collection = ["content"];
    if (props.isBlog) collection.push("blog");
    collection.push(locale.value);

    const language = locale.value;

    const reseult = await queryCollection(
      collection.join("_") as keyof Collections,
    )
      .where("index", "=", link.to)
      .first();

    const post = reseult as
      | ContentBlogEnCollectionItem
      | ContentBlogFrCollectionItem
      | ContentBlogPtCollectionItem
      | ContentEnCollectionItem
      | ContentFrCollectionItem
      | ContentPtCollectionItem;

    return post ? { to: localePath(post.path) } : null;
  }

  return { to: localePath(link.to) };
}

const props = defineProps<{ index: NoteLink; isBlog?: boolean }>();

// Après la déclaration de props et de getLink.
const { data: resolvedLink } = await useAsyncData(
  () => `inside-opensya:link:${props.index}:${locale.value}`,
  async () => ({ link: await getLink(props.index) }),
);
</script>

<template>
  <NuxtLink v-if="resolvedLink?.link" v-bind="resolvedLink.link">
    <slot :resolvedLink />
  </NuxtLink>
</template>
