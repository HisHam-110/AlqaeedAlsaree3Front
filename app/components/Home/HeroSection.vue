<script setup lang="ts">
import type { Hero } from '~/types/landing'

defineProps<{
  hero?: Hero
}>()

const { t, locale } = useI18n()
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
            {{ hero?.title || t('landing.hero.title') }}
          </h1>
          <p
            class="text-muted-foreground mt-6 lg:mt-12 text-base max-w-xl text-pretty"
          >
            {{ hero?.subtitle }}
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
            :src="hero?.image || `/images/screens/promo-sm-screen-${locale}.png`"
            alt="App Mockup"
            height="630"
            width="485"
            class="mx-auto max-h-[630px] w-auto"
          />
        </div>
      </div>
    </div>
  </section>
</template>
