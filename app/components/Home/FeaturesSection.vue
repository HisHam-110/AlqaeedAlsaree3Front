<script setup lang="ts">
import type { Service } from '~/types/landing'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

defineProps<{
  services: Service[]
  loading?: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <section
    id="features"
    class="py-10"
  >
    <FeaturesSkeleton v-if="loading" />
    <div
      v-else-if="services.length"
      class="container"
    >
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 justify-between">
        <!-- image -->
        <div class="hidden lg:col-span-3 lg:flex justify-center">
          <NuxtImg
            data-aos="fade-up"
            src="/images/screens/contact.png"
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
              v-for="service in services"
              :key="service.id"
              class="flex items-center md:justify-start justify-center gap-3"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <NuxtImg
                :src="service.icon || '/icons/success.svg'"
                alt=""
                class="size-7 shrink-0"
              />
              <div>
                <p class="text-[24px]">
                  {{ service.title }}
                </p>
                <p class="text-muted-foreground">
                  {{ service.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
