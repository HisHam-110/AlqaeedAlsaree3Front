<script setup>
import { fetchAbout } from '@/services/api/about'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

const { locale } = useI18n()
const { $settings } = useNuxtApp()

const about = ref([])
const loading = ref(false)
const error = ref(false)

onMounted(async () => {
  try {
    loading.value = true
    const { data } = await fetchAbout()
    about.value = data.value?.data ?? []
  }
  catch (error) {
    error.value = true
    console.error('Failed to fetch about:', error)
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <section
    id="about"
    class="py-10"
  >
    <FeaturesSkeleton v-if="loading" />
    <LoadingError v-else-if="error" />
    <div
      v-else
      class="container"
    >
      <div
        class="lg:grid lg:grid-cols-2 gap-10 flex justify-center items-center flex-col"
      >
        <div class="flex">
          <NuxtImg
            data-aos="fade-up"
            :src="
              locale === 'ar'
                ? $settings.About_us_image
                : $settings.About_us_image_english
            "
            alt="About Image"
            format="webp"
            width="486"
            height="422"
          />
        </div>
        <div class="text-center lg:text-start">
          <div class="text-4xl 4xl:text-5xl font-bold text-primary mb-4 pt-7">
            <h2
              class="text-neutral-800 inline-block text-pretty leading-relaxed"
            >
              {{ $settings.About_us_Title[locale] }}
            </h2>
          </div>
          <p
            class="text-muted-foreground mb-10 text-xl"
            data-aos="fade-up"
          >
            {{ $settings.About_us_Description[locale] }}
          </p>

          <div class="text-neutral-800 font-medium text-2xl">
            <ul class="flex flex-col space-y-2">
              <li
                v-for="(item, index) in about"
                :key="`about-${index}`"
                class="flex items-center gap-8"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <NuxtImg
                  src="/icons/success.svg"
                  alt="feature icon"
                  format="webp"
                />
                {{ item.title }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
