<script setup lang="ts">
const { t } = useI18n();

const applications = [
  { key: "customerPortal", icon: "i-lucide-globe" },
  { key: "humanResources", icon: "i-lucide-users" },
  { key: "internalTools", icon: "i-lucide-layout-dashboard" },
] as const;

const foundations = [
  { key: "identity", icon: "i-lucide-fingerprint" },
  { key: "businessRules", icon: "i-lucide-workflow" },
  { key: "data", icon: "i-lucide-database" },
] as const;

const namespace = "forCompany.foundations.diagram";
</script>

<template>
  <figure data-slot="enterprise-architecture" class="architecture">
    <div class="architecture-grid">
      <div class="foundation-heading">
        {{ t(`${namespace}.foundations.title`) }}
      </div>

      <ul class="applications">
        <li v-for="item in applications" :key="item.key" class="application">
          <span class="node-icon">
            <UIcon :name="item.icon" class="size-5" aria-hidden="true" />
          </span>
          <span class="node-label">
            {{ t(`${namespace}.applications.${item.key}`) }}
          </span>
        </li>
      </ul>

      <!-- Les connexions convergent vers un point commun. -->
      <div class="application-connections" aria-hidden="true">
        <svg
          class="horizontal-connection"
          viewBox="0 0 100 240"
          preserveAspectRatio="none"
        >
          <g class="connection">
            <path d="M0 40 H37 Q50 40 50 53 V187 Q50 200 37 200 H0" />
            <path d="M0 120 H100" />
            <path d="M50 53 Q50 40 63 40 H100" />
            <path d="M50 187 Q50 200 63 200 H100" />
          </g>
          <circle cx="50" cy="120" r="3" class="junction" />
        </svg>

        <svg
          class="vertical-connection"
          viewBox="0 0 300 48"
          preserveAspectRatio="none"
        >
          <g class="connection">
            <path d="M50 0 V12 Q50 24 62 24 H238 Q250 24 250 12 V0" />
            <path d="M150 0 V48" />
          </g>
          <circle cx="150" cy="24" r="3" class="junction" />
        </svg>
      </div>

      <ul class="foundations">
        <li v-for="item in foundations" :key="item.key" class="foundation">
          <UIcon :name="item.icon" class="size-5 shrink-0" aria-hidden="true" />
          <span class="node-label">
            {{ t(`${namespace}.foundations.${item.key}`) }}
          </span>
        </li>
      </ul>

      <div class="infrastructure-connections" aria-hidden="true">
        <svg
          class="horizontal-connection"
          viewBox="0 0 100 240"
          preserveAspectRatio="none"
        >
          <g class="connection">
            <path d="M0 40 H37 Q50 40 50 53 V187 Q50 200 37 200 H0" />
            <path d="M0 120 H100" />
          </g>
          <circle cx="50" cy="120" r="3" class="junction" />
        </svg>
        <svg
          class="vertical-connection infrastructure-vertical"
          viewBox="0 0 100 48"
          preserveAspectRatio="none"
        >
          <path class="connection" d="M50 0 V48" />
          <circle cx="50" cy="24" r="3" class="junction" />
        </svg>
      </div>

      <div class="infrastructure">
        <span class="infrastructure-icon">
          <UIcon name="i-lucide-server" class="size-7" aria-hidden="true" />
        </span>
        <span class="node-label">{{ t(`${namespace}.infrastructure`) }}</span>
      </div>
    </div>

    <figcaption class="architecture-caption">
      {{ t(`${namespace}.caption`) }}
    </figcaption>
  </figure>
</template>

<style scoped>
.architecture {
  --diagram-surface: var(--color-surface, #fff);
  --diagram-outline: var(--color-border-strong, #d4d4d8);
  --diagram-foreground: var(--color-fg, #18181b);
  --diagram-muted: var(--color-fg-muted, #71717a);
  --diagram-line: var(--color-ink-400, #a1a1aa);
  --diagram-accent: var(--color-brand-600, #c56a2d);

  width: 100%;
  min-width: 0;
  margin: 0;
  container: enterprise-architecture / inline-size;
  color: var(--diagram-foreground);
}

:global(.dark) .architecture {
  --diagram-accent: var(--color-brand-400, #f0a76e);
}

.architecture-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: stretch;
  align-items: center;
}

.foundation-heading {
  grid-row: 3;
  margin-bottom: 0.75rem;
  text-align: center;
  font-family: var(--font-display, inherit);
  font-size: 0.875rem;
  font-weight: 600;
}

.applications,
.foundations {
  display: grid;
  padding: 0;
  margin: 0;
  list-style: none;
  min-width: 0;
}

.applications {
  grid-row: 1;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 0.5rem;
}

.application {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: start;
  gap: 0.375rem;
  padding-bottom: 0.5rem;
  text-align: center;
}

.node-icon,
.infrastructure-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid var(--diagram-outline);
  border-radius: 50%;
  background: var(--diagram-surface);
}

.node-label {
  min-width: 0;
  overflow-wrap: anywhere;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.35;
}

.application-connections {
  grid-row: 2;
}

.foundations {
  grid-row: 4;
  gap: 0.5rem;
}

.foundation {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 3.25rem;
  padding: 0.75rem;
  border: 1px solid var(--diagram-outline);
  border-radius: 0.5rem;
  background: var(--diagram-surface);
}

.foundation > :first-child {
  color: var(--diagram-accent);
}

.infrastructure-connections {
  grid-row: 5;
}

.infrastructure {
  grid-row: 6;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.625rem;
  text-align: center;
}

.infrastructure-icon {
  width: 3.75rem;
  height: 3.75rem;
  border-radius: 0.75rem;
}

.connection {
  fill: none;
  stroke: var(--diagram-line);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-dasharray: 2 4;
  vector-effect: non-scaling-stroke;
}

.connection path {
  vector-effect: non-scaling-stroke;
}

.junction {
  fill: var(--diagram-line);
}

.horizontal-connection {
  display: none;
}

.vertical-connection {
  display: block;
  width: 100%;
  height: 3rem;
  overflow: visible;
}

.infrastructure-vertical {
  width: 3rem;
  margin-inline: auto;
}

.architecture-caption {
  max-width: 34rem;
  margin: 1.5rem auto 0;
  color: var(--diagram-muted);
  font-size: 0.75rem;
  line-height: 1.5;
  text-align: center;
}

@container enterprise-architecture (min-width: 30rem) {
  .architecture-grid {
    grid-template-columns:
      minmax(0, 1fr) minmax(2rem, 0.4fr)
      minmax(0, 1.74fr) minmax(2rem, 0.4fr) minmax(0, 0.9fr);
    grid-template-rows: auto 15rem;
    gap: 0;
  }

  .foundation-heading {
    grid-column: 3;
    grid-row: 1;
    align-self: end;
  }

  .applications,
  .foundations {
    grid-row: 2;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: repeat(3, minmax(0, 1fr));
    align-self: stretch;
    gap: 0;
  }

  .applications {
    grid-column: 1;
  }

  .application {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 0;
    text-align: start;
  }

  .application .node-icon {
    order: 2;
    width: 2.5rem;
    height: 2.5rem;
  }

  .application-connections {
    grid-column: 2;
    grid-row: 2;
  }

  .foundations {
    grid-column: 3;
    align-items: center;
  }

  .foundation {
    min-height: 3rem;
    padding: 0.625rem;
  }

  .infrastructure-connections {
    grid-column: 4;
    grid-row: 2;
  }

  .infrastructure {
    grid-column: 5;
    grid-row: 2;
    min-height: 6rem;
  }

  .horizontal-connection {
    display: block;
    width: 100%;
    height: 15rem;
    overflow: visible;
  }

  .vertical-connection {
    display: none;
  }
}
</style>
