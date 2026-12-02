<script setup lang="ts">
import type { About } from '~/types/landing'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

defineProps<{
  about?: About
  loading?: boolean
}>()

const { locale } = useI18n()
</script>

<template>
  <section
    id="about"
    class="py-10"
  >
    <FeaturesSkeleton v-if="loading" />
    <div
      v-else-if="about"
      class="container"
    >
      <div
        class="lg:grid lg:grid-cols-2 gap-10 flex justify-center items-center flex-col"
      >
        <div class="flex">
          <NuxtImg
            data-aos="fade-up"
            :src="about.image || `/images/screens/promo-sm-screen-${locale}.png`"
            alt="About Image"
            width="486"
            height="422"
            class="max-h-[560px] w-auto"
          />
        </div>
        <div class="text-center lg:text-start">
          <div class="text-4xl 4xl:text-5xl font-bold text-primary mb-4 pt-7">
            <h2
              class="text-neutral-800 inline-block text-pretty leading-relaxed"
            >
              {{ about.title }}
            </h2>
          </div>
          <p
            class="text-muted-foreground mb-10 text-xl"
            data-aos="fade-up"
          >
            {{ about.description }}
          </p>

          <div class="text-neutral-800 font-medium text-2xl">
            <ul class="flex flex-col space-y-4">
              <li
                v-for="(item, index) in about.items"
                :key="`about-${index}`"
                class="flex items-center gap-8"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <NuxtImg
                  :src="item.icon || '/icons/success.svg'"
                  alt=""
                  class="size-6 shrink-0"
                />
                <div class="text-start">
                  <p>{{ item.title }}</p>
                  <p class="text-base font-normal text-muted-foreground">
                    {{ item.description }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
