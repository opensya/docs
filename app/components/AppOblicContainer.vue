<script lang="ts" setup>
import { computed } from "vue";

type Side = "top" | "bottom" | "both";

const props = withDefaults(
  defineProps<{
    rotate?: number;
    side?: Side;
  }>(),
  {
    rotate: 3,
    side: "both",
  },
);

const backgroundStyle = computed(() => {
  const angle = Math.abs(props.rotate);
  const offset = `calc(100% * tan(${angle}deg))`;

  const top = props.side !== "bottom";
  const bottom = props.side !== "top";
  const reverse = props.rotate < 0;

  const topLeft = top && !reverse ? offset : "0px";
  const topRight = top && reverse ? offset : "0px";

  const bottomLeft = bottom && reverse ? `calc(100% - ${offset})` : "100%";
  const bottomRight = bottom && !reverse ? `calc(100% - ${offset})` : "100%";

  return {
    clipPath: `polygon(
      0 ${topLeft},
      100% ${topRight},
      100% ${bottomRight},
      0 ${bottomLeft}
    )`,
  };
});
</script>

<template>
  <section class="relative bg-clip-text">
    <div
      class="absolute inset-0 bg-inherit"
      :style="backgroundStyle"
      aria-hidden="true"
    >
      <slot name="back" />
    </div>

    <div class="relative">
      <slot />
    </div>
  </section>
</template>
