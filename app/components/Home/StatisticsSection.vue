<script setup>
import { fetchStatistics } from '@/services/api/statistics'
import CounterAnimation from '@/components/CounterAnimation.vue'

const stats = ref([])
const loading = ref(false)

onMounted(async () => {
  try {
    loading.value = true
    const { data } = await fetchStatistics()
    stats.value = data.value?.data ?? []
  }
  catch (error) {
    console.error('Failed to fetch statistics:', error)
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <section
    id="state"
    class="py-16"
  >
    <div class="container">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        <div
          v-for="(stat, index) in stats"
          :key="index"
          class="flex flex-col items-center gap-4"
          :class="{ 'lg:border-e': index !== stats.length - 1 }"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <NuxtImg
            :src="stat.icon"
            alt="Icon for state"
            class="text-primary size-[41px]"
          />
          <CounterAnimation
            :number="stat.value"
            class="text-[36px] font-bold text-primary mt-2"
          />
          <span class="text-primary text-[26px]">{{ stat.title }}</span>
        </div>
      </div>
    </div>
  </section>
</template>
