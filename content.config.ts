import {
  defineContentConfig,
  defineCollection,
  z,
  defineCollectionSource,
  DefinedCollection,
} from "@nuxt/content";
import { sources } from "./content/utils/index";

const blogSchema = z.object({
  index: z.string().optional(),
  locale: z.string().optional(),
  subtitle: z.string().optional(),
  author: z.string().optional(),
  date: z.string().optional(),
  category: z.string().optional(),
  categories: z.string().array().optional().default([]),
  cover: z.string().optional(),
});

const routeParamSchema = z.union([z.string(), z.number()]);
const routeQueryValueSchema = routeParamSchema.nullable();

const routeOptionsSchema = z.object({
  query: z
    .record(
      z.string(),
      z.union([routeQueryValueSchema, z.array(routeQueryValueSchema)]),
    )
    .optional(),
  hash: z.string().startsWith("#").optional(),
});

const pageTargetSchema = z.union([
  z.string().min(1),
  routeOptionsSchema.extend({
    path: z.string().min(1),
  }),
  routeOptionsSchema.extend({
    name: z.string().min(1),
    params: z
      .record(
        z.string(),
        z.union([routeParamSchema, z.array(routeParamSchema)]),
      )
      .optional(),
  }),
]);

const noteLinkSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("page"),
    to: pageTargetSchema,
  }),
  z.object({
    type: z.enum(["article", "external"]),
    to: z.string().min(1),
  }),
]);

const docCollections: Record<string, DefinedCollection> = {};

for (const [key, source] of Object.entries(sources)) {
  docCollections[key] = defineCollection({ type: "page", source });
}

export default defineContentConfig({
  collections: {
    content_en: defineCollection({
      type: "page",
      source: {
        include: "en/others/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),
    content_fr: defineCollection({
      type: "page",
      source: {
        include: "fr/others/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),
    content_pt: defineCollection({
      type: "page",
      source: {
        include: "pt/others/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),

    content_blog_en: defineCollection({
      type: "page",
      source: {
        include: "en/blog/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),
    content_blog_fr: defineCollection({
      type: "page",
      source: {
        include: "fr/blog/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),
    content_blog_pt: defineCollection({
      type: "page",
      source: {
        include: "pt/blog/**/*.md",
        prefix: "",
      },
      schema: blogSchema,
    }),

    insideOpensyaNotes: defineCollection({
      type: "data",
      source: "notes/**/*.json",
      schema: z.object({
        summary: z.union([
          z.string().trim().min(1),
          z.record(z.string(), z.string().trim().min(1)),
        ]),
        link: noteLinkSchema,
        // link: z.object({
        //   type: z.enum(["page", "article", "external"]),
        //   to: z.string().min(1),
        // }),
        done: z.boolean().optional(),
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
    }),

    ...docCollections,
  },
});
