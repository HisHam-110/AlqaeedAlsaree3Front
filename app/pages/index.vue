<script lang="ts" setup>
import { fetchHome } from '~/services'
import type { About, Hero, Service } from '~/types/landing'

const { t, locale } = useI18n()

useHead(() => ({
  title: t('meta.title'),
}))

// The key carries the language: the page is rebuilt when the language changes
// (the route changes), and a shared key would hand back the other language's
// cached answer. Fall back to bundled content if the backend API is unreachable.
const { data: home, status } = await useAsyncData(
  `landing-home-${locale.value}`,
  async () => {
    try {
      return await fetchHome()
    }
    catch (err) {
      console.warn('Failed to fetch landing home data, using fallback content:', err)
      return null
    }
  },
)

const loading = computed(() => status.value === 'pending' && !home.value)

const hero = computed<Hero>(() => home.value?.hero ?? {
  title: t('landing.hero.title'),
  subtitle: t('landing.hero.subtitle'),
  image: null,
  cta_text: t('landing.promo.title'),
})

const services = computed<Service[]>(() => {
  if (home.value?.services?.length) {
    return home.value.services
  }

  return [
    {
      id: 1,
      title: t('landing.features.items.categories.title'),
      description: t('landing.features.items.categories.description'),
      icon: '/icons/success.svg',
    },
    {
      id: 2,
      title: t('landing.features.items.filter.title'),
      description: t('landing.features.items.filter.description'),
      icon: '/icons/success.svg',
    },
    {
      id: 3,
      title: t('landing.features.items.details.title'),
      description: t('landing.features.items.details.description'),
      icon: '/icons/success.svg',
    },
    {
      id: 4,
      title: t('landing.features.items.favorites.title'),
      description: t('landing.features.items.favorites.description'),
      icon: '/icons/success.svg',
    },
  ]
})

const about = computed<About>(() => home.value?.about ?? {
  title: t('landing.about.title'),
  description: t('landing.about.description'),
  image: null,
  items: [
    {
      title: t('landing.about.items.easy_browse.title'),
      description: t('landing.about.items.easy_browse.description'),
      icon: '/icons/success.svg',
    },
    {
      title: t('landing.about.items.trusted_sellers.title'),
      description: t('landing.about.items.trusted_sellers.description'),
      icon: '/icons/success.svg',
    },
    {
      title: t('landing.about.items.fast_order.title'),
      description: t('landing.about.items.fast_order.description'),
      icon: '/icons/success.svg',
    },
  ],
})
</script>

<template>
  <div class="min-h-80">
    <HeroSection :hero="hero" />
    <FeaturesSection
      :services="services"
      :loading="loading"
    />
    <PromoSection :hero="hero" />
    <AboutSection
      :about="about"
      :loading="loading"
    />
    <StatisticsSection
      :statistics="home?.statistics ?? []"
      :loading="loading"
    />
    <ContactUs />
  </div>
</template>
