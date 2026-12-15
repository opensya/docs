import type { Ref } from "vue";
import type { Collections } from "@nuxt/content";

type CollectionItem = Collections[keyof Collections];

export function useQueryCollection<T extends CollectionItem = CollectionItem>(
  slug: Ref<string>,
  {
    collection = "content",
    isBlog = false,
    useLocale = true,
  }: { collection?: string; isBlog?: boolean; useLocale?: boolean } = {},
) {
  const { locale, localeCodes } = useI18n();

  function getCollectionName(code?: string): keyof Collections {
    const segments = [collection];

    if (isBlog) segments.push("blog");
    if (useLocale && code) segments.push(code);

    return segments.join("_") as keyof Collections;
  }

  async function findContent(code?: string): Promise<T | null> {
    const content = await queryCollection(getCollectionName(code))
      .path(slug.value)
      .first();

    return content as T | null;
  }

  async function resolveContent(): Promise<T | null> {
    if (!useLocale) {
      return findContent();
    }

    const codes = [
      locale.value,
      ...localeCodes.value.filter((code) => code !== locale.value),
    ];

    for (const code of codes) {
      const content = await findContent(code);

      if (content) return content;
    }

    return null;
  }

  const key = computed(() =>
    ["query-collection", getCollectionName(locale.value), slug.value].join(":"),
  );

  return useAsyncData<T | null>(key, resolveContent);
}
