import type { GitRepositoryType } from "@nuxt/content";

export const sources: Record<
  string,
  {
    repository: string | GitRepositoryType;
    prefix: string;
    include: string;
    i18nKey: string;
  }
> = {
  unviteDocs: {
    i18nKey: "unvite",
    prefix: "/docs/unvite",
    repository: { url: "https://github.com/opensya/unvite" },
    include: "docs/content/**",
  },

  oruntimeDocs: {
    i18nKey: "oruntime",
    prefix: "/docs/oruntime",
    repository: { url: "https://github.com/opensya/oruntime" },
    include: "docs/content/**",
  },

  persistenceDocs: {
    i18nKey: "persistence",
    prefix: "/docs/persistence",
    repository: { url: "https://github.com/opensya/persistence" },
    include: "docs/content/**",
  },
};
