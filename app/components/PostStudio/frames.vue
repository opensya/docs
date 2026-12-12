<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import { useResizeObserver } from "@vueuse/core";
import { toPng } from "html-to-image";

import { socialMedia, type SocialNetwork } from "./types";

const props = withDefaults(
  defineProps<{
    filename?: string;
    defaultNetwork?: SocialNetwork;
  }>(),
  {
    filename: "social-post",
    defaultNetwork: "linkedin",
  },
);

const toast = useToast();

const activeNetwork = ref<SocialNetwork>(props.defaultNetwork);
const viewport = ref<HTMLDivElement | null>(null);

const frames = new Map<SocialNetwork, HTMLDivElement>();

const isCapturing = ref(false);
const error = ref<string | null>(null);
const availableWidth = ref(0);

const activeConfig = computed(() => socialMedia[activeNetwork.value]);

const scale = computed(() => {
  if (!availableWidth.value) return 1;

  return Math.min(availableWidth.value / activeConfig.value.width, 1);
});

const previewStyle = computed(() => ({
  width: `${activeConfig.value.width * scale.value}px`,
  height: `${activeConfig.value.height * scale.value}px`,
}));

const canvasStyle = computed(() => ({
  width: `${activeConfig.value.width}px`,
  height: `${activeConfig.value.height}px`,
  transform: `scale(${scale.value})`,
}));

useResizeObserver(viewport, ([entry]) => {
  if (!entry) return;

  availableWidth.value = entry.contentRect.width;
});

/**
 * Enregistre la référence DOM de chaque frame.
 */
function registerFrame(network: SocialNetwork, element: unknown): void {
  if (element instanceof HTMLDivElement) {
    frames.set(network, element);
  } else {
    frames.delete(network);
  }
}

/**
 * Sélectionne le réseau social à prévisualiser.
 */
function selectNetwork(network: SocialNetwork): void {
  if (isCapturing.value) return;

  activeNetwork.value = network;
  error.value = null;
}

/**
 * Capture la frame active à sa résolution originale.
 */
async function capture(): Promise<void> {
  if (isCapturing.value) return;

  const network = activeNetwork.value;
  const frame = frames.get(network);
  const config = socialMedia[network];

  if (!frame) return;

  isCapturing.value = true;
  error.value = null;

  try {
    await nextTick();
    await document.fonts.ready;

    // Attendre le chargement des images.
    const images = Array.from(frame.querySelectorAll("img"));

    await Promise.all(images.map((image) => image.decode()));

    const dataUrl = await toPng(frame, {
      width: config.width,
      height: config.height,
      canvasWidth: config.width,
      canvasHeight: config.height,
      pixelRatio: 1,
      cacheBust: true,
    });

    const link = document.createElement("a");

    link.download = `${props.filename}-${network}.png`;
    link.href = dataUrl;

    document.body.appendChild(link);
    link.click();
    link.remove();

    toast.add({
      title: "Capture terminée",
      description: `Image ${config.name} — ${config.width} × ${config.height} px`,
      icon: "i-lucide-circle-check",
      color: "success",
    });
  } catch (cause) {
    console.error("Social post capture failed:", cause);

    error.value = "Impossible de capturer l’image.";

    toast.add({
      title: "Échec de la capture",
      description: error.value,
      icon: "i-lucide-circle-alert",
      color: "error",
    });
  } finally {
    isCapturing.value = false;
  }
}

defineExpose({
  capture,
  activeNetwork,
  selectNetwork,
});
</script>

<template>
  <UCard
    class="min-w-0"
    :ui="{
      body: 'p-4 sm:p-6',
      header: 'p-4',
      footer: 'p-3',
    }"
  >
    <template #header>
      <div class="flex flex-wrap items-center gap-3">
        <UButtonGroup>
          <UButton
            v-for="(config, network) in socialMedia"
            :key="network"
            :icon="config.icon"
            :label="config.name"
            :color="activeNetwork === network ? 'primary' : 'neutral'"
            :variant="activeNetwork === network ? 'solid' : 'outline'"
            :disabled="isCapturing"
            :aria-pressed="activeNetwork === network"
            @click="selectNetwork(network)"
          />
        </UButtonGroup>

        <UBadge color="neutral" variant="subtle" icon="i-lucide-proportions">
          {{ activeConfig.width }} × {{ activeConfig.height }} px
        </UBadge>

        <div class="grow" />

        <UColorModeButton />

        <UButton
          icon="i-lucide-camera"
          label="Capturer"
          color="primary"
          :loading="isCapturing"
          @click="capture"
        />
      </div>
    </template>

    <div class="flex min-w-0 flex-col gap-4">
      <UAlert
        v-if="error"
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        title="Erreur de capture"
        :description="error"
      />

      <!-- Zone de prévisualisation -->
      <div
        ref="viewport"
        class="flex min-w-0 justify-center overflow-hidden bg-muted"
      >
        <div class="relative shrink-0 overflow-hidden" :style="previewStyle">
          <div
            class="absolute top-0 left-0 origin-top-left"
            :style="canvasStyle"
          >
            <!-- Frames des réseaux sociaux -->
            <div
              v-for="(config, network) in socialMedia"
              v-show="activeNetwork === network"
              :key="network"
              :ref="(element) => registerFrame(network, element)"
              class="relative box-border overflow-hidden bg-white"
              :style="{
                width: `${config.width}px`,
                height: `${config.height}px`,
              }"
            >
              <slot :name="network" :network="network" :config="config">
                <slot :network="network" :config="config" />
              </slot>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div
        class="flex flex-wrap items-center justify-center gap-4 text-xs text-muted"
      >
        <div class="flex items-center gap-1.5">
          <UIcon name="i-lucide-scan" />

          <span> {{ activeConfig.width }} × {{ activeConfig.height }} px </span>
        </div>

        <div class="flex items-center gap-1.5">
          <UIcon name="i-lucide-zoom-in" />

          <span>{{ Math.round(scale * 100) }} %</span>
        </div>

        <div class="flex items-center gap-1.5">
          <UIcon name="i-lucide-image" />

          <span>PNG</span>
        </div>
      </div>
    </template>
  </UCard>
</template>
