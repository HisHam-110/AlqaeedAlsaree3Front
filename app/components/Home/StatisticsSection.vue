<script setup lang="ts">
import type { Statistic } from '~/types/landing'
import CounterAnimation from '@/components/CounterAnimation.vue'
import CountBoxSkelton from '@/components/Skeltons/CountBoxSkelton.vue'

defineProps<{
  statistics: Statistic[]
  loading?: boolean
}>()
</script>

<template>
  <section
    v-if="loading || statistics.length"
    id="state"
    class="py-16"
  >
    <div class="container">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <template v-if="loading">
          <CountBoxSkelton
            v-for="n in 4"
            :key="'skeleton-' + n"
          />
        </template>

        <template v-else>
          <div
            v-for="(stat, index) in statistics"
            :key="stat.key"
            class="flex flex-col items-center gap-4"
            :class="{ 'lg:border-e': index !== statistics.length - 1 }"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <NuxtImg
              :src="stat.icon || '/icons/success.svg'"
              alt=""
              class="text-primary size-[41px]"
            />
            <CounterAnimation
              :number="stat.number"
              class="text-[36px] font-bold text-primary mt-2"
            />
            <span class="text-primary text-[26px]">{{ stat.title }}</span>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
