<script lang="ts" setup>
import enBadge from '@/assets/images/badges/app-store-en.svg'
import arBadge from '@/assets/images/badges/app-store-ar.svg'
import { fetchSettings } from '~/services'

const { locale } = useI18n()

const settings = ref<Record<string, unknown>>({})

onMounted(async () => {
  const { data } = await fetchSettings()

  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  if (Array.isArray(data?.value?.data)) {
    // Convert array to an object { key: value }
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    data.value.data.forEach((item: { key: string, value: unknown }) => {
      settings.value[item.key] = item.value
    })
  }
})
</script>

<template>
  <a
    :href="settings.app_store as string"
    target="_blank"
    class="bg-primary rounded-lg p-5 flex justify-center items-center"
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
