<script lang="ts" setup>
import enBadge from '@/assets/images/badges/app-store-en.svg'
import arBadge from '@/assets/images/badges/app-store-ar.svg'
import { useNuxtApp } from '#app'

const { locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <a
    :href="$settings.app_store as string"
    target="_blank"
    class="bg-foreground rounded-lg p-5 flex justify-center items-center"
  >
    <img
      :src="locale === 'ar' ? arBadge : enBadge"
      alt="App Store"
      height="36"
      width="165"
      class="pointer-events-none -mb-1"
    >
  </a>
</template>

<style scoped></style>
