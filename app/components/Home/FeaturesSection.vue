<script setup>
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const features = [
  { key: 'drinking_water' },
  { key: 'irrigation_water' },
  { key: 'feature_quality' },
  { key: 'fast_delivery' },
]
</script>

<template>
  <section
    id="feature"
    class="pb-10"
  >
    <div class="container">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 justify-between">
        <!-- image -->
        <div class="hidden lg:col-span-3 lg:flex justify-center">
          <NuxtImg
            data-aos="fade-up"
            :src="locale === 'ar' ? '/images/screens/features-screen-ar.png' : '/images/screens/features-screen-en.png'"
            alt="App preview"
            height="464"
            width="522"
            format="webp"
          />
        </div>

        <!-- features -->
        <div class="lg:col-span-2 text-center lg:text-start -mt-4 lg:mt-4">
          <h2 class="title-underline text-primary text-2xl md:text-4xl font-bold inline-block mb-11">
            {{ t('landing.feature.our_features') }}
          </h2>
          <p
            data-aos="fade-up"
            class="text-muted-foreground text-xl font-medium mb-20"
          >
            {{ t('landing.feature.features_description') }}
          </p>
          <div class="mt-6 flex flex-col gap-5">
            <div
              v-for="(feature, index) in features"
              :key="index"
              class="flex items-center md:flex-row flex-col gap-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <NuxtImg
                src="/icons/success.svg"
                alt="feature icon"
                format="webp"
              />
              <div>
                <p class="text-[24px]">
                  {{ t(`landing.feature.${feature.key}`) }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
