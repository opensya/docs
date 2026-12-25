import type { Ref } from "vue";
import type {
  Collections,
  ContentNavigationItem,
  PageCollections,
} from "@nuxt/content";

type CollectionItem = Collections[keyof Collections];

function useContent<T extends unknown>(
  cb: (collectioName: keyof Collections) => Promise<T | null>,
  {
    collection = "content",
    isBlog = false,
    useLocale = true,
  }: {
    collection?: string;
    isBlog?: boolean;
    useLocale?: boolean;
  } = {},
) {
  const { locale, localeCodes } = useI18n();

  function getCollectionName(code?: string): keyof Collections {
    const segments = [collection];

    if (isBlog) segments.push("blog");
    if (useLocale && code) segments.push(code);

    return segments.join("_") as keyof Collections;
  }

  async function resolveContent(): Promise<T | null> {
    if (!useLocale) {
      return cb(getCollectionName());
    }

    const codes = [
      locale.value,
      ...localeCodes.value.filter((code) => code !== locale.value),
    ];

    for (const code of codes) {
      const content = await cb(getCollectionName(code));

      if (content) return content;
    }

    return null;
  }

  return resolveContent;
}

export function useQueryCollection<T extends CollectionItem = CollectionItem>(
  slug: Ref<string>,
  options: Parameters<typeof useContent>[1] = {},
) {
  return useContent<T>(async (collectioName) => {
    const content = await queryCollection(collectioName)
      .path(slug.value)
      .first();

    return content as T | null;
  }, options);
}

export function useqSeryCollectionItemSurroundings<
  T extends ContentNavigationItem[] = ContentNavigationItem[],
>(slug: Ref<string>, options: Parameters<typeof useContent>[1] = {}) {
  return useContent<T>(async (collectioName) => {
    const content = await queryCollectionItemSurroundings(
      collectioName as keyof PageCollections,
      slug.value,
      {
        fields: ["description"],
      },
    );

    return content as T | null;
  }, options);
}
