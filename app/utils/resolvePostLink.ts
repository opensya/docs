import type { RouteLocationRaw } from "vue-router";

type NoteLink =
  | { type: "page"; to: RouteLocationRaw }
  | { type: "article" | "external"; to: string };

type LinkProps = {
  to: RouteLocationRaw;
  external?: true;
};

export async function getLink(link: NoteLink): Promise<LinkProps | null> {
  const { locale } = useI18n();
  const localePath = useLocalePath();

  if (link.type === "external") {
    return { to: link.to, external: true };
  }

  if (link.type === "article") {
    const language = locale.value;

    if (language !== "fr" && language !== "en" && language !== "pt") {
      return null;
    }

    const article = await queryCollection(`content_blog_${language}`)
      .where("index", "=", link.to)
      .first();

    return article ? { to: localePath(article.path) } : null;
  }

  return { to: localePath(link.to) };
}
