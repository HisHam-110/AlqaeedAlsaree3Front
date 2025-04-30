<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
import { useHead } from '#imports'

const { t } = useI18n()

useHead(() => ({
  title: t('meta.title'),
}))
</script>

<template>
  <div class="min-h-80">
    <HeroSection />
    <FeaturesSection />
    <PromoSection />
    <AboutSection />
    <StatisticsSection />
    <ContactUs />
  </div>
</template>
