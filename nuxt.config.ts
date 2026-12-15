import { fileURLToPath } from "node:url";
import { sources } from "./content/utils/index";

export default defineNuxtConfig({
  compatibilityDate: "2026-10-01",
  modules: [
    "@nuxt/ui",
    "@nuxtjs/i18n",
    "@nuxt/content",
    "@nuxt/image",
    "nuxt-og-image",
  ],

  css: ["~/assets/css/main.css"],

  devtools: { enabled: true },

  components: [{ global: true, path: "./components/app" }],

  runtimeConfig: {
    resendApiKey: "",
    contactFrom: "",
    public: {
      contactEmail: "",
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: "en" },
      title: "Opensya — Open software building blocks.",
      script: [
        {
          src: "https://analytics.runablejs.com/script.js",
          "data-website-id": "1ea69d0c-c562-4e72-9353-368df5a512c2",
        },
        {
          src: "https://analytics.runablejs.com/recorder.js",
          "data-website-id": "1ea69d0c-c562-4e72-9353-368df5a512c2",
        },
      ],

      meta: [
        // { name: "theme-color", content: "#f56d00" },
      ],
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
  },

  nitro: {
    prerender: { routes: ["/"] },

    serverAssets: [
      {
        baseName: "templates",
        dir: fileURLToPath(new URL("./server/templates", import.meta.url)),
      },
    ],
  },

  ui: {
    colorMode: true,
  },

  i18n: {
    defaultLocale: "en",
    strategy: "prefix_and_default",
    customRoutes: "meta",
    locales: [
      { code: "fr", name: "Français", file: "fr.json" },
      { code: "en", name: "English", file: "en.json" },
      { code: "pt", name: "Portuguese", file: "pt.json" },
    ],
  },

  hooks: {
    "content:file:afterParse"(ctx) {
      const { content, collection } = ctx;
      const source = sources[collection.name];
      if (!source?.prefix || !content.body) return;

      // Props qui contiennent un lien interne
      const LINK_PROPS = ["href", "to"];

      const rewrite = (props: any) => {
        if (!props || typeof props !== "object") return;

        for (const key of LINK_PROPS) {
          const value = props[key];
          if (
            typeof value === "string" &&
            value.startsWith("/") &&
            !value.startsWith("//") &&
            !(value === source.prefix || value.startsWith(`${source.prefix}/`))
          ) {
            props[key] = `${source.prefix}${value}`;
          }
        }
      };

      const visit = (node: any) => {
        if (Array.isArray(node)) {
          // minimark : [tag, props, ...children]
          const [, props, ...children] = node;
          rewrite(props);
          children.forEach(visit);
        } else if (node && typeof node === "object") {
          // AST classique : { type, tag, props, children }
          rewrite(node.props);
          node.children?.forEach(visit);
        }
      };

      const body: any = content.body;
      if (Array.isArray(body.value)) body.value.forEach(visit);
      else visit(body);
    },
  },
});
