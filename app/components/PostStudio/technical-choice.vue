<script setup lang="ts">
import SocialPostStudio from "./frames.vue";
</script>

<template>
  <SocialPostStudio filename="technical-choice">
    <template #default="{ network }">
      <section class="relative h-full flex flex-col justify- overflow-hidden">
        <div
          class="absolute inset-0 bg-linear-to-br from-bg to-neutral-300 dark:to-neutral-800"
        >
          <AppGrain
            aria-hidden="true"
            class="absolute inset-0 opacity-20"
          ></AppGrain>
        </div>

        <div class="relative flex flex-col justify-center text- h-full">
          <UContainer
            class="relative mt-auto sm:-rotate-4 flex flex-col gap-5 max-w-5xl"
          >
            <h1 class="text-6xl font-notch">
              {{ $t("forCompany.challenges.highlight") }}
            </h1>
          </UContainer>

          <section class="mt-auto relative z-51 mb-16 bg-">
            <div
              class="bg-default h-200 inset-0 -rotate-3 absolute w-[300%] top-0 left-1/2 -translate-x-1/2"
            ></div>

            <div class="-rotate-3 relative py-5">
              <UContainer class="relative max-w-4xl">
                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-3 mt-8">
                    <img
                      src="/images/domutala.jpeg"
                      alt=""
                      width="64"
                      height="64"
                      class="size-12 rounded-full transition-transform duration-500 motion-reduce:transition-none"
                    />
                    <div>
                      <div class="text-xl font-bold leading-[1.1]">
                        Mamadou DIA
                      </div>
                      <div>Founder of Opensya</div>
                    </div>
                  </div>

                  <div
                    class="flex items-end gap-1.5 leading-[1.1] select-none ml-auto"
                  >
                    <AppLogo aria-hidden="true" class="text- h-8" />

                    <span
                      class="font-notch font-semibold leading-[1.1] text-3xl"
                    >
                      Opensya
                    </span>
                  </div>
                </div>
              </UContainer>
            </div>
          </section>
        </div>
      </section>
    </template>
  </SocialPostStudio>
</template>
