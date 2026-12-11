<script lang="ts" setup>
withDefaults(defineProps<{ tag?: string }>(), { tag: "div" });
</script>
<template>
  <component :is="tag" class="group/frame relative border border-border">
    <span
      class="absolute top-0 left-0 border-inverted/50 border-t border-l size-3.5 group-hover/frame:border-primary rounded-tl-[inherit]"
    />
    <span
      class="absolute top-0 right-0 border-inverted/50 border-t border-r size-3.5 group-hover/frame:border-primary rounded-tr-[inherit]"
    />

    <span
      class="absolute bottom-0 left-0 border-inverted/50 border-b border-l size-3.5 group-hover/frame:border-primary rounded-bl-[inherit]"
    />
    <span
      class="absolute bottom-0 right-0 border-inverted/50 border-b border-r size-3.5 group-hover/frame:border-primary rounded-br-[inherit]"
    />

    <slot />
  </component>
</template>
