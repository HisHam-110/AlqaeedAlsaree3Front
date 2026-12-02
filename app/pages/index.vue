<script lang="ts" setup>
import { fetchHome } from '~/services'

const { t, locale } = useI18n()

useHead(() => ({
  title: t('meta.title'),
}))

const { data: home, status, error } = await useAsyncData(
  'landing-home',
  fetchHome,
  { watch: [locale] },
)

const loading = computed(() => status.value === 'pending' && !home.value)
</script>

<template>
  <div class="min-h-80">
    <LoadingError v-if="error" />
    <template v-else>
      <HeroSection :hero="home?.hero" />
      <FeaturesSection
        :services="home?.services ?? []"
        :loading="loading"
      />
      <PromoSection :hero="home?.hero" />
      <AboutSection
        :about="home?.about"
        :loading="loading"
      />
      <StatisticsSection
        :statistics="home?.statistics ?? []"
        :loading="loading"
      />
      <ContactUs />
    </template>
  </div>
</template>
