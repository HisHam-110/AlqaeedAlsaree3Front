<script lang="ts" setup>
import { fetchHome } from '~/services'

const { t, locale } = useI18n()

useHead(() => ({
  title: t('meta.title'),
}))

// The key carries the language: the page is rebuilt when the language changes
// (the route changes), and a shared key would hand back the other language's
// cached answer.
const { data: home, status, error } = await useAsyncData(
  `landing-home-${locale.value}`,
  fetchHome,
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
