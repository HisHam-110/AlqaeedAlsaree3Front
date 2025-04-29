<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { fetchFeatures } from '@/services/api/features'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

const { t, locale } = useI18n()

const features = ref([])
const loading = ref(false)

onMounted(async () => {
  try {
    loading.value = true
    const { data } = await fetchFeatures()
    features.value = data.value?.data ?? []
  }
  catch (error) {
    console.error('Failed to fetch features:', error)
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <section
    id="features"
    class="pb-10"
  >
    <FeaturesSkeleton v-if="loading" />
    <div
      v-else
      class="container"
    >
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
          <h2 class="border-b-[5px] border-primary pb-2 text-foreground text-2xl md:text-4xl font-bold inline-block mb-10">
            {{ t('landing.features.our_features') }}
          </h2>
          <div class="flex flex-col gap-5">
            <div
              v-for="(feature, index) in features"
              :key="index"
              class="flex items-center md:justify-start justify-center gap-3"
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
                  {{ feature.title }}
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
