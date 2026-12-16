<script setup lang="ts">
import type { AppScreenType } from './AppPhoneMockup.vue'

const props = withDefaults(defineProps<{
  screens?: AppScreenType[]
  intervalMs?: number
}>(), {
  screens: () => ['seller', 'driver', 'filter', 'search', 'details', 'favorites', 'home'],
  intervalMs: 3000,
})

const activeIndex = ref(0)
const isPaused = ref(false)

const activeScreen = computed<AppScreenType>(() => props.screens[activeIndex.value] ?? 'filter')

onMounted(() => {
  const timer = setInterval(() => {
    if (!isPaused.value) {
      activeIndex.value = (activeIndex.value + 1) % props.screens.length
    }
  }, props.intervalMs)
  onUnmounted(() => clearInterval(timer))
})
</script>

<template>
  <div
    class="flex flex-col items-center select-none"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div class="relative mx-auto w-[244px] sm:w-[264px] flex items-center justify-center">
      <Transition
        mode="out-in"
        enter-active-class="transition-all duration-400 ease-out"
        enter-from-class="opacity-0 translate-x-6 scale-[0.98]"
        enter-to-class="opacity-100 translate-x-0 scale-100"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="opacity-100 translate-x-0 scale-100"
        leave-to-class="opacity-0 -translate-x-6 scale-[0.98]"
      >
        <img
          v-if="activeScreen === 'seller' || activeScreen === 'driver' || activeScreen === 'home'"
          :key="activeScreen"
          :src="activeScreen === 'seller'
            ? '/images/screens/seller-phone.png'
            : activeScreen === 'driver'
              ? '/images/screens/driver-phone.png'
              : '/images/screens/home-phone.png'"
          :alt="activeScreen"
          class="w-[244px] sm:w-[264px] h-auto drop-shadow-2xl"
        >
        <div
          v-else
          :key="`coded-${activeScreen}`"
          class="w-full"
        >
          <AppPhoneMockup :screen="activeScreen" />
        </div>
      </Transition>
    </div>

    <!-- Screen indicator dots -->
    <div class="flex items-center gap-2 mt-4">
      <button
        v-for="(scr, idx) in screens"
        :key="scr"
        type="button"
        :aria-label="scr"
        class="h-2 rounded-full transition-all duration-300"
        :class="idx === activeIndex ? 'w-7 bg-primary' : 'w-2 bg-primary/25 hover:bg-primary/50'"
        @click="activeIndex = idx"
      />
    </div>
  </div>
</template>
