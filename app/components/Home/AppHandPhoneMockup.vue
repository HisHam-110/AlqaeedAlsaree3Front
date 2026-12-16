<script setup lang="ts">
import type { AppScreenType } from './AppPhoneMockup.vue'

const { locale } = useI18n()
const isAr = computed(() => locale.value === 'ar')

const screens: AppScreenType[] = ['home', 'seller', 'driver', 'details', 'search', 'filter', 'favorites']
const activeIndex = ref(0)
const isPaused = ref(false)

const activeScreen = computed<AppScreenType>(() => screens[activeIndex.value] ?? 'home')

onMounted(() => {
  const timer = setInterval(() => {
    if (!isPaused.value) {
      activeIndex.value = (activeIndex.value + 1) % screens.length
    }
  }, 3200)
  onUnmounted(() => clearInterval(timer))
})
</script>

<template>
  <div
    class="relative mx-auto w-full max-w-[340px] sm:max-w-[440px] flex flex-col items-center justify-center select-none"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div
      class="relative w-full overflow-hidden rounded-3xl shadow-2xl border border-primary/20"
      dir="rtl"
    >
      <img
        src="/images/screens/promo-courier.jpg"
        alt="القائد السريع - جودة توصل للباب"
        class="w-full h-auto block"
      >

      <!-- Top-right brand mark -->
      <div class="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 flex items-center gap-2">
        <div class="rounded-xl bg-white/95 p-1 shadow">
          <img
            src="/images/logo.png"
            alt="القائد السريع"
            class="h-8 sm:h-9 w-auto"
          >
        </div>
        <div class="text-white text-right leading-tight">
          <p class="text-xs sm:text-sm font-bold">
            {{ isAr ? 'القائد السريع' : 'Quick Commander' }}
          </p>
          <p class="text-[9px] sm:text-[10px] text-white/80">
            {{ isAr ? 'مواشي • أثاث • أعلاف' : 'Livestock • Furniture • Feed' }}
          </p>
        </div>
      </div>

      <!-- Top-left store badge -->
      <div class="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 text-left text-white">
        <p class="text-[9px] sm:text-[10px] font-semibold text-white/90 mb-1">
          {{ isAr ? 'حمّل تطبيق القائد السريع' : 'Download App' }}
        </p>
        <div class="flex items-center gap-1.5 justify-end">
          <span class="size-5 sm:size-6 rounded-md bg-white/15 border border-white/30 flex items-center justify-center">
            <Icon
              name="mdi:apple"
              size="13"
            />
          </span>
          <span class="size-5 sm:size-6 rounded-md bg-white/15 border border-white/30 flex items-center justify-center">
            <Icon
              name="mdi:google-play"
              size="13"
            />
          </span>
        </div>
      </div>

      <!-- Center poster headline -->
      <div class="absolute inset-x-4 top-[14%] sm:top-[15%] text-center text-white pointer-events-none">
        <h3 class="text-xl sm:text-3xl font-bold tracking-tight drop-shadow">
          {{ isAr ? 'القائد السريع!' : 'Quick Commander!' }}
        </h3>
        <p class="text-sm sm:text-lg font-medium text-white/95 mt-0.5 sm:mt-1 drop-shadow">
          {{ isAr ? 'جودة توصل للباب' : 'Quality Delivered to Your Door' }}
        </p>
      </div>

      <!-- Live Changing App Screens Inside the Giant Smartphone -->
      <div
        dir="ltr"
        class="absolute left-[48.35%] top-[45.7%] w-[20.65%] h-[42.1%] overflow-hidden rounded-[14px] sm:rounded-[18px] bg-white shadow-inner"
        style="transform: perspective(700px) rotateY(-10deg) rotateZ(-0.4deg);"
      >
        <Transition
          mode="out-in"
          enter-active-class="transition-all duration-400 ease-out"
          enter-from-class="opacity-0 translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition-all duration-250 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <img
            v-if="activeScreen === 'home' || activeScreen === 'seller' || activeScreen === 'driver'"
            :key="activeScreen"
            :src="activeScreen === 'home'
              ? '/images/screens/app-home.png'
              : activeScreen === 'seller'
                ? '/images/screens/app-seller.png'
                : '/images/screens/driver-screen.png'"
            :alt="activeScreen"
            class="w-full h-full object-cover object-top"
          >
          <div
            v-else
            :key="`coded-${activeScreen}`"
            class="origin-top-left w-[244px] h-[610px] scale-[0.288] sm:scale-[0.373] [&>div]:!w-full [&>div]:!h-full [&>div]:!p-0 [&>div]:!rounded-none [&>div]:!shadow-none [&>div]:!ring-0 [&>div]:!bg-white"
          >
            <AppPhoneMockup :screen="activeScreen" />
          </div>
        </Transition>
      </div>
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
