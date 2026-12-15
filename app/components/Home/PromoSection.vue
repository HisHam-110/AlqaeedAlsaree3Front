<script setup lang="ts">
import type { Hero } from '~/types/landing'

defineProps<{
  hero?: Hero
}>()

const { t } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <section
    id="promo"
    class="relative overflow-hidden bg-primary text-white text-center py-20"
  >
    <!-- subtle animated background glow -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 -start-24 size-80 rounded-full bg-white/10 blur-3xl animate-pulse"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -bottom-24 -end-24 size-96 rounded-full bg-secondary/20 blur-3xl animate-pulse"
    />

    <div class="container relative z-10">
      <!-- header -->
      <h2
        class="text-2xl md:text-4xl font-bold"
        data-aos="fade-up"
      >
        {{ hero?.cta_text || t('landing.promo.title') }}
      </h2>
      <p
        class="text-md md:text-lg text-white/85 text-balance max-w-2xl mx-auto mt-4 mb-10"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        {{ t('landing.promo.subtitle') }}
      </p>

      <!-- 3D interactive app screens carousel -->
      <AppScreensCarousel />

      <!-- download the app -->
      <div
        class="mt-10 text-center"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        <p
          v-if="$settings.contact_info.description"
          class="text-2xl my-8"
        >
          {{ $settings.contact_info.description }}
        </p>
        <div class="flex flex-wrap justify-center items-center gap-y-4 gap-x-8">
          <AppStoreBadge class="transition-transform duration-300 hover:scale-105" />
          <GooglePlayBadge class="transition-transform duration-300 hover:scale-105" />
        </div>
      </div>
    </div>
  </section>
</template>
