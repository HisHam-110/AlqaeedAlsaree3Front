<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
</script>

<template>
  <section
    id="hero"
    class="py-16"
  >
    <div class="container">
      <div class="grid lg:grid-cols-3 gap-8">
        <!-- content -->
        <div class="lg:col-span-2 text-center lg:text-start">
          <h1
            class="text-5xl 4xl:text-6xl font-bold text-primary mb-4 inline-block"
          >
            {{ t("landing.hero.app_name") }}
          </h1>
          <div class="text-3xl lg:text-4xl 4xl:text-5xl text-primary">
            <p class="my-6">
              {{ t("landing.hero.app_description") }}
            </p>
            <p>
              {{ t("landing.hero.water_security") }}
            </p>
          </div>
          <p
            class="text-muted-foreground mt-6 lg:mt-12 text-base max-w-xl text-pretty"
          >
            {{ t("landing.hero.app_details") }}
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
                ? '/img/screens/hero-screen-ar.png'
                : '/img/screens/hero-screen-en.png'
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
