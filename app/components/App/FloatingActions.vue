<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'

const { $settings } = useNuxtApp()
const { locale } = useI18n()
const isAr = computed(() => locale.value === 'ar')

const showScrollTop = ref(false)

const whatsappUrl = computed(() => {
  const raw = $settings.social?.whatsapp?.replace(/\D/g, '')
  const phone = raw || '966500000000'
  return `https://api.whatsapp.com/send?phone=${phone}`
})

function onScroll() {
  showScrollTop.value = window.scrollY > 300
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-center gap-2.5 sm:gap-3">
    <!-- Scroll to Top -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4 scale-75"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-4 scale-75"
    >
      <button
        v-show="showScrollTop"
        type="button"
        :aria-label="isAr ? 'العودة للأعلى' : 'Scroll to top'"
        :title="isAr ? 'العودة للأعلى' : 'Scroll to top'"
        class="size-11 sm:size-12 rounded-full bg-primary text-white shadow-lg shadow-primary/30 border border-white/20 flex items-center justify-center hover:bg-[#03734B] hover:-translate-y-1 transition-all duration-300"
        @click="scrollToTop"
      >
        <ArrowUp class="size-5" />
      </button>
    </Transition>

    <!-- WhatsApp Floating Button -->
    <a
      :href="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'"
      :title="isAr ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'"
      class="group relative size-12 sm:size-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 flex items-center justify-center hover:scale-110 transition-transform duration-300"
    >
      <span
        aria-hidden="true"
        class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"
      />
      <Icon
        name="mdi:whatsapp"
        size="30"
        class="relative z-10"
      />
    </a>
  </div>
</template>
