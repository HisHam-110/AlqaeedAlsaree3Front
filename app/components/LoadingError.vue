<script setup>
const { t } = useI18n()
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen">
    <NuxtImg
      data-aos="fade-up"
      src="/images/loading-error.png"
      alt="error Image"
      format="webp"
      width="542"
      height="542"
    />
    <p>{{ t('landing.loading_error.description') }}</p>
  </div>
</template>
