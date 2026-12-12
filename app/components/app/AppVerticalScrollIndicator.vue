<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

withDefaults(
  defineProps<{
    side?: "left" | "right";
  }>(),
  {
    side: "left",
  },
);

const content = ref<HTMLElement | null>(null);
const visibleStart = ref(0);
const visibleEnd = ref(0);

let frame: number | null = null;
let resizeObserver: ResizeObserver | undefined;

function updateIndicator() {
  frame = null;

  const bounds = content.value?.getBoundingClientRect();
  if (!bounds || bounds.height <= 0) {
    visibleStart.value = 0;
    visibleEnd.value = 0;
    return;
  }

  const viewportHeight = document.documentElement.clientHeight;

  // Projette les bords de la fenêtre sur la hauteur totale du contenu.
  visibleStart.value = Math.min(1, Math.max(0, -bounds.top / bounds.height));
  visibleEnd.value = Math.min(
    1,
    Math.max(0, (viewportHeight - bounds.top) / bounds.height),
  );
}

function scheduleUpdate() {
  if (frame === null) {
    frame = window.requestAnimationFrame(updateIndicator);
  }
}

onMounted(() => {
  updateIndicator();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);

  resizeObserver = new ResizeObserver(scheduleUpdate);

  if (content.value) {
    resizeObserver.observe(content.value);
  }

  resizeObserver.observe(document.body);
});

onUnmounted(() => {
  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", scheduleUpdate);
  resizeObserver?.disconnect();

  if (frame !== null) {
    window.cancelAnimationFrame(frame);
  }
});
</script>

<template>
  <div
    class="grid gap-x-4"
    :class="
      side === 'left'
        ? 'grid-cols-[auto_minmax(0,1fr)]'
        : 'grid-cols-[minmax(0,1fr)_auto]'
    "
  >
    <div
      ref="content"
      class="row-start-1 min-w-0 self-start"
      :class="side === 'left' ? 'col-start-2' : 'col-start-1'"
    >
      <slot />
    </div>

    <div
      aria-hidden="true"
      class="pointer-events-none sticky top-[calc((100dvh-var(--rail-height))/2)] row-start-1 h-(--rail-height) w-1.5 self-start rounded-full bg-current/15 [--rail-height:65dvh]"
      :class="side === 'left' ? 'col-start-1' : 'col-start-2'"
    >
      <div
        class="absolute inset-x-0 rounded-full bg-current"
        :style="{
          top: `${visibleStart * 100}%`,
          height: `${(visibleEnd - visibleStart) * 100}%`,
        }"
      />
    </div>
  </div>
</template>
