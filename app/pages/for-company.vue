<script setup lang="ts">
const { t } = useI18n();
const localePath = useLocalePath();

definePageMeta({
  colorMode: "dark",
  i18n: {
    paths: {
      en: "/for-businesses",
      fr: "/pour-les-entreprises",
      pt: "/para-as-empresas",
    },
  },
});

const { open: openContactBubble } = useContactBubble();

const links = {
  projects: "/projects",
  sprint: "/sprint",
  contact: "/contact",
} as const;

const challenges = [
  { key: "interoperability", icon: "i-lucide-network" },
  { key: "reuse", icon: "i-lucide-layers" },
  { key: "modernization", icon: "i-lucide-refresh-cw" },
  { key: "independence", icon: "i-lucide-shield-check" },
] as const;

const openSource = [
  { key: "evaluate", icon: "i-lucide-eye" },
  { key: "adapt", icon: "i-lucide-settings" },
  { key: "transfer", icon: "i-lucide-users" },
  { key: "infrastructure", icon: "i-lucide-server" },
] as const;

const services = [
  { key: "architecture", icon: "i-lucide-drafting-compass" },
  { key: "development", icon: "i-lucide-code-xml" },
  { key: "integration", icon: "i-lucide-unplug" },
  { key: "modernization", icon: "i-lucide-git-branch" },
] as const;

useSeoMeta({
  title: () => t("forCompany.seo.title"),
  description: () => t("forCompany.seo.description"),
});
</script>

<template>
  <main data-slot="enterprise">
    <section
      class="relative md:h-screen flex flex-col justify- overflow-hidden border-b- border-border text-"
    >
      <div
        class="absolute inset-0 bg-linear-to-br from-bg to-neutral-300 dark:to-neutral-800"
        oclass="absolute inset-0 bg-linear-to-tr from-bg to-orange-300 dark:to-orange-500"
      >
        <AppGrain class="absolute inset-0 opacity-20"></AppGrain>
      </div>

      <div class="relative flex flex-col justify-start text- h-full">
        <UContainer
          class="relative mb-auto sm:-rotate-4 flex flex-col gap-5 py-24 lg:py-30"
        >
          <h1 class="max-w-4xl font-notch lg:mt-24 lg:ml- lg:text-">
            {{ $t("forCompany.hero.title") }}
          </h1>

          <p class="max-w-4xl text- lg:ml- lg:text-">
            {{ $t("forCompany.hero.description") }}
          </p>

          <div class="mt-auto pt-15 flex flex-wrap justify-end gap-3">
            <UButton
              href="https://cal.com/mamadou-dia"
              target="_blank"
              rel="noopener noreferrer"
              variant="solid"
              color="neutral"
              size="3xl"
              class="font-normal group rounded-4xl"
              icon="i-iconoir-calendar-plus-solid"
            >
              {{ $t("forCompany.hero.primaryAction") }}
            </UButton>
          </div>
        </UContainer>

        <section class="md:mt-10 relative z-51 mb-16 bg-">
          <div
            class="bg-default h-200 inset-0 -rotate-3 absolute w-[300%] top-0 left-1/2 -translate-x-1/2"
          ></div>

          <div class="-rotate-3 relative py-5">
            <UContainer class="relative">
              <div class="flex flex-wrap gap-3">
                <UButton
                  :to="localePath({ name: 'projects' })"
                  rel="noopener noreferrer"
                  variant="outline"
                  color="neutral"
                  size="3xl"
                  class="font-normal group rounded-4xl"
                >
                  {{ $t("forCompany.hero.secondaryAction") }}

                  <UIcon
                    name="i-lucide-arrow-right"
                    class="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </UButton>
              </div>
            </UContainer>
          </div>
        </section>
      </div>
    </section>

    <section
      aria-labelledby="enterprise-challenges-title"
      class="py-16 sm:py-24"
    >
      <UContainer>
        <header class="mb-10 max-w-3xl space-y-4 text-center mx-auto">
          <h2 id="enterprise-challenges-title" class="font-notch-title text-h2">
            {{ t("forCompany.challenges.title") }}
          </h2>
          <p class="text-pretty text-fg-muted">
            {{ t("forCompany.challenges.description") }}
          </p>
          <p class="text-pretty font-medium text-fg">
            {{ t("forCompany.challenges.highlight") }}
          </p>
        </header>
        <ul class="grid gap-3 sm:grid-cols-2 md:grid-cols-4 max-w-7xl mx-auto">
          <AppFrame
            v-for="item in challenges"
            :key="item.key"
            tag="li"
            class="bg- p-5 rounded-2xl"
          >
            <UIcon
              :name="item.icon"
              class="mb-5 size-8 text-primary"
              aria-hidden="true"
            />
            <h3 class="text-h3">
              {{ t(`forCompany.challenges.items.${item.key}.title`) }}
            </h3>
            <p class="mt-3 text-pretty text-fg-muted">
              {{ t(`forCompany.challenges.items.${item.key}.description`) }}
            </p>
          </AppFrame>
        </ul>
      </UContainer>
    </section>

    <section
      aria-labelledby="enterprise-foundations-title"
      class="py-16 sm:py-24"
    >
      <UContainer>
        <div class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div class="max-sm:order-2">
            <AppEnterpriseArchitecture />
          </div>

          <div class="space-y-4">
            <h2
              id="enterprise-foundations-title"
              class="font-notch-title text-h2"
            >
              {{ t("forCompany.foundations.title") }}
            </h2>
            <p class="text-pretty text-fg-muted">
              {{ t("forCompany.foundations.description") }}
            </p>
            <p class="text-pretty text-fg">
              {{ t("forCompany.foundations.lead") }}
            </p>
            <NuxtLink :to="localePath(links.projects)" class="arrow-link">
              {{ t("forCompany.foundations.action") }}
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4"
                aria-hidden="true"
              />
            </NuxtLink>
          </div>
        </div>
      </UContainer>
    </section>

    <AppOblicContainer class="py-24 sm:py-30 bg-black" :rotate="3">
      <section aria-labelledby="enterprise-durability-title" class="hidden">
        <UContainer>
          <div class="max-w-4xl space-y-6 ml-auto md:-rotate-3">
            <h2
              id="enterprise-durability-title"
              class="font-notch-title text-h1 text-right"
            >
              {{ t("forCompany.durability.title") }}
            </h2>
            <div class="max-w-3xl space-y-4 text-pretty text-lg text-fg-muted">
              <p>{{ t("forCompany.durability.paragraphs.0") }}</p>
              <p>{{ t("forCompany.durability.paragraphs.1") }}</p>
            </div>
          </div>
        </UContainer>
      </section>

      <section aria-labelledby="enterprise-open-source-title" class="">
        <UContainer>
          <div class="">
            <header class="max-w-xl space-y-4 md:-rotate-4">
              <h2
                id="enterprise-open-source-title"
                class="font-notch-title text-h2"
              >
                {{ t("forCompany.openSource.title") }}
              </h2>
              <p class="text-pretty font-medium">
                {{ t("forCompany.openSource.lead") }}
              </p>
              <p class="text-pretty text-fg-muted">
                {{ t("forCompany.openSource.description") }}
              </p>
            </header>

            <ul
              class="mt-16 grid gap-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            >
              <li
                v-for="item in openSource"
                :key="item.key"
                class="flex flex-col items-start gap-4 py-6 border-t border-border"
              >
                <UIcon
                  :name="item.icon"
                  class="mt-1 size-6 shrink-0 text-brand-600 dark:text-brand-400"
                  aria-hidden="true"
                />
                <div>
                  <h3>
                    {{ t(`forCompany.openSource.items.${item.key}.title`) }}
                  </h3>
                  <p class="mt-2 text-pretty text-fg-muted">
                    {{
                      t(`forCompany.openSource.items.${item.key}.description`)
                    }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </UContainer>
      </section>
    </AppOblicContainer>

    <section aria-labelledby="enterprise-sprint-title" class="py-16 sm:py-24">
      <UContainer>
        <header class="mb-10 max-w-3xl space-y-4">
          <p class="section-eyebrow">{{ t("forCompany.sprint.eyebrow") }}</p>
          <h2 id="enterprise-sprint-title" class="font-notch-title text-h2">
            {{ t("forCompany.sprint.title") }}
          </h2>
          <p class="text-pretty text-fg-muted">
            {{ t("forCompany.sprint.description") }}
          </p>
        </header>
        <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AppFrame
            v-for="item in services"
            :key="item.key"
            tag="li"
            class="rounded-xl border border-border p-6"
          >
            <UIcon
              :name="item.icon"
              class="mb-5 size-7 text-brand-600 dark:text-brand-400"
              aria-hidden="true"
            />
            <h3>{{ t(`forCompany.sprint.items.${item.key}.title`) }}</h3>
            <p class="mt-3 text-pretty text-fg-muted">
              {{ t(`forCompany.sprint.items.${item.key}.description`) }}
            </p>
          </AppFrame>
        </ul>

        <div class="mt-5">
          <UButton
            href="https://cal.com/mamadou-dia"
            target="_blank"
            rel="noopener noreferrer"
            variant="solid"
            color="neutral"
            size="3xl"
            class="font-normal group rounded-4xl"
            icon="i-iconoir-calendar-plus-solid"
          >
            {{ $t("forCompany.sprint.action") }}
          </UButton>
        </div>
      </UContainer>
    </section>

    <section
      id="contact"
      aria-labelledby="enterprise-contact-title"
      class="scroll-mt-24 py-16 sm:py-24"
    >
      <UContainer>
        <AppFrame class="rounded-xl bg-black p-8 text-white sm:p-12 lg:p-16">
          <div class="max-w-3xl space-y-5">
            <p class="section-eyebrow text-ink-300!">
              {{ t("forCompany.contact.eyebrow") }}
            </p>
            <h2 id="enterprise-contact-title" class="font-notch-title text-h1">
              {{ t("forCompany.contact.title") }}
            </h2>
            <p class="text-pretty text-lg text-ink-200">
              {{ t("forCompany.contact.description") }}
            </p>
            <p class="text-pretty text-ink-200">
              {{ t("forCompany.contact.lead") }}
            </p>
            <UButton
              size="2xl"
              class="mt-2 rounded-4xl group"
              icon="i-iconoir-chat-lines-solid"
              @click="openContactBubble = true"
            >
              {{ t("forCompany.contact.primaryAction") }}
            </UButton>
          </div>
        </AppFrame>
      </UContainer>
    </section>
  </main>
</template>
