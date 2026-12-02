<script lang="ts" setup>
import enBadge from '@/assets/images/badges/google-play-en.svg'
import arBadge from '@/assets/images/badges/google-play-ar.svg'

const { locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <a
    :href="$settings.app_links.google_play ?? undefined"
    target="_blank"
    rel="noopener"
    class="bg-foreground rounded-lg p-5 flex justify-center items-center"
  >
    <img
      :src="locale === 'ar' ? arBadge : enBadge"
      alt="Google Play"
      height="36"
      width="165"
      class="pointer-events-none -mb-1"
    >
  </a>
</template>
