<script setup lang="ts">
import type { Hero } from '~/types/landing'

defineProps<{
  hero?: Hero
}>()

const { t, locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <section
    id="promo"
    class="bg-primary text-white text-center py-16"
  >
    <div class="container">
      <!-- header -->
      <h2
        class="text-2xl md:text-3xl font-bold"
        data-aos="fade-up"
      >
        {{ hero?.cta_text || t('footer.download_now') }}
      </h2>
      <p
        class="text-md text-balance mt-4"
        data-aos="fade-up"
      >
        {{ hero?.subtitle }}
      </p>
      <!-- images & screens -->
      <div
        class="mt-10 flex justify-center"
        data-aos="zoom-in"
      >
        <NuxtImg
          :src="`/images/screens/promo-sm-screen-${locale}.png`"
          alt="Promo Image"
          format="webp"
          width="355"
          height="717"
        />
      </div>
      <!-- download the app -->
      <div
        class="mt-5 text-center"
        data-aos="zoom-in"
      >
        <p class="text-2xl my-12">
          {{ $settings.contact_info.description }}
        </p>
        <div class="flex flex-wrap justify-center items-center gap-y-4 gap-x-8">
          <AppStoreBadge />
          <GooglePlayBadge />
        </div>
      </div>
    </div>
  </section>
</template>
