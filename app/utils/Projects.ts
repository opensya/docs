import type { RouteLocationAsRelativeGeneric } from "vue-router";

interface IProject {
  key: string;
  url: string | RouteLocationAsRelativeGeneric;
  github: string;
  target?: "_blank" | "_self";
}

export const ProjectKeys = [
  "persistence",
  "unvite",
  "authen",
  "unchat",
  "runable",
  "oruntime",
  "epizod",
  "syt",
  "vContent",
] as const;

export const Projects: Record<(typeof ProjectKeys)[number], IProject> = {
  persistence: {
    key: "persistence",
    url: "/docs/persistence",
    github: "https://github.com/opensya/persistence",
  },
  unvite: {
    key: "unvite",
    url: "/docs/unvite",
    github: "https://github.com/opensya/unvite",
  },
  authen: {
    key: "authen",
    url: "https://github.com/opensya/authen",
    target: "_blank",
    github: "https://github.com/opensya/authen",
  },
  unchat: {
    key: "unchat",
    url: "https://unchat.opensya.com",
    target: "_blank",
    github: "https://github.com/opensya/unchat",
  },
  runable: {
    key: "runable",
    url: "https://runablejs.com",
    target: "_blank",
    github: "https://github.com/runablejs/runable",
  },
  oruntime: {
    key: "oruntime",
    url: "/docs/oruntime",
    github: "https://github.com/opensya/oruntime",
  },
  epizod: {
    key: "epizod",
    url: "https://github.com/domutala/epizod",
    target: "_blank",
    github: "https://github.com/domutala/epizod",
  },
  syt: {
    key: "syt",
    url: "https://github.com/domutala/syt",
    target: "_blank",
    github: "https://github.com/domutala/syt",
  },
  vContent: {
    key: "vContent",
    url: "https://github.com/domutala/v-content",
    target: "_blank",
    github: "https://github.com/domutala/v-content",
  },
};
