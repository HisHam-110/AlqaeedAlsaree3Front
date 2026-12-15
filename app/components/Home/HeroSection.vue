<script setup lang="ts">
import type { Hero } from '~/types/landing'

defineProps<{
  hero?: Hero
}>()

const { t } = useI18n()
</script>

<template>
  <section
    id="hero"
    class="pt-10 sm:pt-14 lg:pt-16 pb-10 overflow-hidden"
  >
    <div class="container">
      <div class="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        <!-- content -->
        <div class="lg:col-span-7 text-center lg:text-start relative z-10">
          <!-- Distinctive App Brand Name -->
          <div
            class="inline-flex items-center gap-2.5 rounded-2xl bg-secondary/10 border border-secondary/30 px-4 py-2 mb-5"
            data-aos="fade-up"
          >
            <span class="size-2.5 rounded-full bg-secondary animate-pulse" />
            <span class="font-brand text-2xl sm:text-3xl font-extrabold text-secondary tracking-wide">
              {{ t('siteName') }}
            </span>
          </div>

          <h1
            class="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4 block max-w-2xl leading-[1.6] sm:leading-[1.55] mx-auto lg:mx-0"
            data-aos="fade-up"
            data-aos-delay="80"
          >
            {{ hero?.title || t('landing.hero.title') }}
          </h1>
          <p
            class="text-muted-foreground mt-6 lg:mt-8 text-base md:text-lg max-w-xl leading-relaxed mx-auto lg:mx-0"
            data-aos="fade-up"
            data-aos-delay="140"
          >
            {{ hero?.subtitle || t('landing.hero.subtitle') }}
          </p>
          <div
            class="flex justify-center lg:justify-start flex-wrap gap-4 mt-10 lg:mt-14"
            data-aos="fade-up"
            data-aos-delay="220"
          >
            <AppStoreBadge class="transition-transform duration-300 hover:-translate-y-1" />
            <GooglePlayBadge class="transition-transform duration-300 hover:-translate-y-1" />
          </div>
        </div>

        <!-- image mockup -->
        <div
          class="lg:col-span-5 relative flex justify-center"
          data-aos="zoom-in-up"
          data-aos-delay="180"
        >
          <div
            aria-hidden="true"
            class="absolute inset-6 rounded-full bg-primary/15 blur-3xl -z-10"
          />
          <NuxtImg
            v-if="hero?.image"
            :src="hero.image"
            alt="App Mockup"
            height="630"
            width="360"
            quality="95"
            format="webp"
            class="mx-auto max-h-[580px] w-auto rounded-[2rem] shadow-2xl animate-float"
          />
          <AppHandPhoneMockup
            v-else
          />
        </div>
      </div>
    </div>
  </section>
</template>
