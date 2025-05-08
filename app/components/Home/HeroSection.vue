<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <section
    id="hero"
    class="pt-16"
  >
    <div class="container">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- content -->
        <div class="lg:col-span-2 text-center lg:text-start">
          <h1
            class="text-4xl 4xl:text-5xl font-bold text-primary mb-4 inline-block max-w-xl"
          >
            {{ $settings.Home_Title[locale] }}
          </h1>
          <p
            class="text-muted-foreground mt-6 lg:mt-12 text-base max-w-xl text-pretty"
          >
            {{ $settings.Home_Description[locale] }}
          </p>
          <div
            class="flex justify-center lg:justify-start flex-wrap gap-4 mt-10 lg:mt-20"
          >
            <AppStoreBadge />
            <GooglePlayBadge />
          </div>
        </div>

        <!-- image mockup -->
        <div>
          <NuxtImg
            :src="
              locale === 'ar'
                ? $settings.home_image
                : $settings.home_image_english
            "
            alt="App Mockup"
            height="630"
            width="485"
            class="mx-auto"
            format="webp"
          />
        </div>
      </div>
    </div>
  </section>
</template>
