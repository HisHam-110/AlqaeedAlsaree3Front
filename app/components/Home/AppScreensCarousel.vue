<script setup lang="ts">
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-vue-next'

interface AppScreenSlide {
  key: 'seller' | 'driver' | 'home' | 'details' | 'search' | 'filter' | 'favorites'
  image: string
  badge: string
  title: string
  description: string
}

const { t, locale } = useI18n()
const isRtl = computed(() => locale.value === 'ar')

const slides = computed<AppScreenSlide[]>(() => [
  {
    key: 'seller',
    image: '/images/screens/app-seller.png',
    badge: t('landing.promo.screens.seller.badge'),
    title: t('landing.promo.screens.seller.title'),
    description: t('landing.promo.screens.seller.description'),
  },
  {
    key: 'driver',
    image: '/images/screens/driver-screen.png',
    badge: t('landing.promo.screens.driver.badge'),
    title: t('landing.promo.screens.driver.title'),
    description: t('landing.promo.screens.driver.description'),
  },
  {
    key: 'home',
    image: '/images/screens/app-home.png',
    badge: t('landing.promo.screens.home.badge'),
    title: t('landing.promo.screens.home.title'),
    description: t('landing.promo.screens.home.description'),
  },
  {
    key: 'details',
    image: '/images/screens/app-details.png',
    badge: t('landing.promo.screens.details.badge'),
    title: t('landing.promo.screens.details.title'),
    description: t('landing.promo.screens.details.description'),
  },
  {
    key: 'search',
    image: '/images/screens/app-search.png',
    badge: t('landing.promo.screens.search.badge'),
    title: t('landing.promo.screens.search.title'),
    description: t('landing.promo.screens.search.description'),
  },
  {
    key: 'filter',
    image: '/images/screens/app-filter.png',
    badge: t('landing.promo.screens.filter.badge'),
    title: t('landing.promo.screens.filter.title'),
    description: t('landing.promo.screens.filter.description'),
  },
  {
    key: 'favorites',
    image: '/images/screens/app-favorites.png',
    badge: t('landing.promo.screens.favorites.badge'),
    title: t('landing.promo.screens.favorites.title'),
    description: t('landing.promo.screens.favorites.description'),
  },
])

const activeIndex = ref(0)
const isPaused = ref(false)
let touchStartX = 0

function normalizeOffset(index: number): number {
  const total = slides.value.length
  let diff = index - activeIndex.value
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function goTo(index: number) {
  const total = slides.value.length
  activeIndex.value = ((index % total) + total) % total
}

function next() {
  goTo(activeIndex.value + 1)
}

function prev() {
  goTo(activeIndex.value - 1)
}

function slideCardStyle(index: number) {
  const rawOffset = normalizeOffset(index)
  const dir = isRtl.value ? -1 : 1
  const offset = rawOffset * dir
  const abs = Math.abs(rawOffset)

  if (abs === 0) {
    return {
      transform: 'translateX(0px) scale(1) rotateY(0deg)',
      zIndex: 30,
      opacity: 1,
    }
  }
  if (abs === 1) {
    return {
      transform: `translateX(${offset * 195}px) scale(0.84) rotateY(${offset * -14}deg)`,
      zIndex: 20,
      opacity: 0.78,
    }
  }
  return {
    transform: `translateX(${offset * 330}px) scale(0.68) rotateY(${offset * -22}deg)`,
    zIndex: 10,
    opacity: 0.42,
  }
}

function onTouchStart(e: TouchEvent) {
  touchStartX = e.changedTouches[0]?.clientX ?? 0
}

function onTouchEnd(e: TouchEvent) {
  const endX = e.changedTouches[0]?.clientX ?? 0
  const delta = endX - touchStartX
  if (Math.abs(delta) < 40) return
  if (isRtl.value) {
    if (delta > 0) next()
    else prev()
  }
  else {
    if (delta < 0) next()
    else prev()
  }
}

onMounted(() => {
  const timer = setInterval(() => {
    if (!isPaused.value) {
      next()
    }
  }, 4200)
  onUnmounted(() => clearInterval(timer))
})

const activeSlide = computed(() => slides.value[activeIndex.value] ?? slides.value[0]!)
</script>

<template>
  <div
    class="relative select-none"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    <!-- Screen selector tabs -->
    <div
      class="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8"
      data-aos="fade-up"
    >
      <button
        v-for="(slide, idx) in slides"
        :key="slide.key"
        type="button"
        class="px-4 py-2 rounded-full text-sm sm:text-base font-medium transition-all duration-300 border"
        :class="idx === activeIndex
          ? 'bg-secondary text-white border-secondary shadow-lg scale-105'
          : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/20'"
        @click="goTo(idx)"
      >
        {{ slide.badge }}
      </button>
    </div>

    <!-- 3D Coverflow Stage -->
    <div
      class="relative mx-auto h-[470px] sm:h-[560px] md:h-[590px] max-w-5xl flex items-center justify-center overflow-hidden"
      style="perspective: 1400px;"
      data-aos="zoom-in"
    >
      <button
        v-for="(slide, idx) in slides"
        :key="slide.key"
        type="button"
        :aria-label="slide.badge"
        class="absolute transition-all duration-500 ease-out cursor-pointer focus:outline-none"
        :style="slideCardStyle(idx)"
        @click="goTo(idx)"
      >
        <div
          class="scale-[0.80] sm:scale-95 md:scale-100 rounded-[2.8rem] transition-all duration-500"
          :class="idx === activeIndex ? 'ring-4 ring-secondary/80 drop-shadow-[0_25px_45px_rgba(0,0,0,0.45)]' : 'opacity-85'"
        >
          <img
            v-if="slide.key === 'seller' || slide.key === 'driver' || slide.key === 'home'"
            :src="slide.key === 'seller'
              ? '/images/screens/seller-phone.png'
              : slide.key === 'driver'
                ? '/images/screens/driver-phone.png'
                : '/images/screens/home-phone.png'"
            :alt="slide.title"
            class="w-[244px] sm:w-[264px] h-auto"
          >
          <AppPhoneMockup
            v-else
            :screen="slide.key"
          />
        </div>
      </button>

      <!-- Prev / Next floating arrows -->
      <button
        type="button"
        aria-label="Previous screen"
        class="absolute start-1 sm:start-5 z-40 size-9 sm:size-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all duration-300"
        @click="prev"
      >
        <ChevronRight
          v-if="isRtl"
          class="size-5 sm:size-6"
        />
        <ChevronLeft
          v-else
          class="size-5 sm:size-6"
        />
      </button>

      <button
        type="button"
        aria-label="Next screen"
        class="absolute end-1 sm:end-5 z-40 size-9 sm:size-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all duration-300"
        @click="next"
      >
        <ChevronLeft
          v-if="isRtl"
          class="size-5 sm:size-6"
        />
        <ChevronRight
          v-else
          class="size-5 sm:size-6"
        />
      </button>
    </div>

    <!-- Active screen caption -->
    <div class="mt-6 max-w-xl mx-auto min-h-[108px] px-4">
      <Transition
        mode="out-in"
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          :key="activeSlide.key"
          class="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-6 py-4 text-center"
        >
          <div class="inline-flex items-center gap-1.5 text-secondary text-sm font-bold mb-1">
            <Sparkles class="size-4" />
            <span>{{ activeSlide.badge }}</span>
          </div>
          <h3 class="text-xl font-bold text-white">
            {{ activeSlide.title }}
          </h3>
          <p class="text-sm sm:text-base text-white/85 mt-1 leading-relaxed">
            {{ activeSlide.description }}
          </p>
        </div>
      </Transition>
    </div>
  </div>
</template>
