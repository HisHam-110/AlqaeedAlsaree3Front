<script setup lang="ts">
import { Heart, LayoutGrid, ShieldCheck, SlidersHorizontal } from 'lucide-vue-next'
import type { Service } from '~/types/landing'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

defineProps<{
  services: Service[]
  loading?: boolean
}>()

const { t } = useI18n()

const featureIcons = [LayoutGrid, SlidersHorizontal, ShieldCheck, Heart]
function iconFor(index: number) {
  return featureIcons[index % featureIcons.length]
}
</script>

<template>
  <section
    id="features"
    class="py-12 sm:py-16 md:py-20 overflow-hidden"
  >
    <FeaturesSkeleton v-if="loading" />
    <div
      v-else-if="services.length"
      class="container"
    >
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
        <!-- Phone Mockup -->
        <div
          class="lg:col-span-5 flex justify-center items-center order-2 lg:order-1"
          data-aos="fade-up"
        >
          <AppCyclingPhone class="scale-90 sm:scale-95 lg:scale-100 animate-float" />
        </div>

        <!-- Features Cards -->
        <div class="lg:col-span-7 text-center lg:text-start order-1 lg:order-2">
          <h2
            class="border-b-[5px] border-primary pb-2 text-foreground text-2xl sm:text-3xl md:text-4xl font-extrabold inline-block mb-8 sm:mb-10"
            data-aos="fade-up"
          >
            {{ t('landing.features.our_features') }}
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 text-start">
            <div
              v-for="(service, idx) in services"
              :key="service.id"
              class="group rounded-2xl bg-white border border-border/80 p-5 shadow-sm hover:shadow-lg hover:shadow-primary/10 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col gap-3"
              data-aos="fade-up"
              :data-aos-delay="(idx + 1) * 100"
            >
              <div class="flex items-center justify-between">
                <div class="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <component
                    :is="iconFor(idx)"
                    class="size-6"
                  />
                </div>
                <span class="text-xs font-extrabold text-primary/40 group-hover:text-primary transition-colors">
                  0{{ idx + 1 }}
                </span>
              </div>
              <div>
                <h3 class="text-lg sm:text-xl font-bold text-foreground mb-1.5 leading-snug">
                  {{ service.title }}
                </h3>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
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
