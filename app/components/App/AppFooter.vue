<script setup lang="ts">
import logo from '@/assets/images/logo.svg'

const { t, locale } = useI18n()
const { author } = useAppConfig()
const { $settings } = useNuxtApp()
const isAr = computed(() => locale.value === 'ar')

const socialLinks = computed(() => {
  const social = $settings.social
  const whatsapp = social.whatsapp?.replace(/\D/g, '')

  return [
    { name: 'X', icon: 'ri:twitter-x-fill', url: social.x },
    { name: 'Instagram', icon: 'mdi:instagram', url: social.instagram },
    { name: 'Facebook', icon: 'ri:facebook-fill', url: social.facebook },
    { name: 'TikTok', icon: 'ri:tiktok-fill', url: social.tiktok },
    { name: 'Snapchat', icon: 'mdi:snapchat', url: social.snapchat },
    { name: 'WhatsApp', icon: 'mdi:whatsapp', url: whatsapp ? `https://api.whatsapp.com/send?phone=${whatsapp}` : null },
  ].filter((link): link is { name: string, icon: string, url: string } => Boolean(link.url))
})

const quickLinks = computed(() => [
  { to: '/#hero', label: t('nav.home') },
  { to: '/#features', label: t('nav.features') },
  { to: '/#about', label: t('nav.about') },
  { to: '/#contact', label: t('nav.contact_us') },
])
</script>

<template>
  <footer class="relative overflow-hidden bg-gradient-to-b from-primary to-[#024d32] text-white pt-16 pb-8">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 start-1/2 -translate-x-1/2 size-96 rounded-full bg-white/5 blur-3xl"
    />

    <div class="container relative z-10">
      <!-- Download App Banner -->
      <div
        class="rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 px-6 py-10 md:py-12 text-center mb-14 shadow-xl"
        data-aos="fade-up"
      >
        <h2 class="text-2xl lg:text-3xl font-bold mb-3">
          {{ t("footer.download_now") }}
        </h2>
        <p class="text-white/80 max-w-xl mx-auto mb-8 text-sm sm:text-base">
          {{ t('landing.promo.subtitle') }}
        </p>
        <div class="flex justify-center flex-wrap gap-4">
          <GooglePlayBadge class="!bg-black transition-transform duration-300 hover:scale-105" />
          <AppStoreBadge class="!bg-black transition-transform duration-300 hover:scale-105" />
        </div>
      </div>

      <!-- Main Footer Columns -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15 text-center md:text-start">
        <!-- Brand -->
        <div class="md:col-span-5 flex flex-col items-center md:items-start gap-4">
          <div class="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
            <img
              :src="$settings.logo_dark || $settings.logo || logo"
              alt="Alqaeed Alsarei Logo"
              height="40"
              class="h-10 w-auto"
            >
          </div>
          <p class="text-white/80 text-sm sm:text-base leading-relaxed max-w-sm">
            {{ t('meta.description') }}
          </p>
        </div>

        <!-- Quick Links -->
        <div class="md:col-span-3">
          <h3 class="text-lg font-bold mb-4 text-secondary">
            {{ isAr ? 'روابط سريعة' : 'Quick Links' }}
          </h3>
          <ul class="space-y-2.5 text-white/85 text-sm sm:text-base">
            <li
              v-for="link in quickLinks"
              :key="link.to"
            >
              <NuxtLinkLocale
                :to="link.to"
                class="hover:text-secondary transition-colors"
              >
                {{ link.label }}
              </NuxtLinkLocale>
            </li>
          </ul>
        </div>

        <!-- Legal & Social -->
        <div class="md:col-span-4 flex flex-col items-center md:items-start">
          <h3 class="text-lg font-bold mb-4 text-secondary">
            {{ isAr ? 'السياسات والتواصل' : 'Legal & Social' }}
          </h3>
          <ul class="space-y-2.5 text-white/85 text-sm sm:text-base mb-6">
            <li>
              <NuxtLinkLocale
                to="/privacy-policy"
                class="hover:text-secondary transition-colors"
              >
                {{ t('footer.privacy_policy') }}
              </NuxtLinkLocale>
            </li>
            <li>
              <NuxtLinkLocale
                to="/terms-and-conditions"
                class="hover:text-secondary transition-colors"
              >
                {{ t('footer.terms') }}
              </NuxtLinkLocale>
            </li>
          </ul>

          <div
            v-if="socialLinks.length"
            class="flex justify-center md:justify-start items-center gap-3 flex-wrap"
          >
            <NuxtLink
              v-for="link in socialLinks"
              :key="link.name"
              :to="link.url"
              :aria-label="link.name"
              external
              target="_blank"
              class="text-white flex justify-center items-center size-10 border border-white/25 rounded-full hover:bg-secondary hover:border-secondary transition-all duration-300"
            >
              <Icon
                :name="link.icon"
                size="19"
              />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Bottom Copyright -->
      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/75">
        <p>
          {{ t("footer.developed_by") }}
          <a
            :href="author.url"
            class="text-white underline underline-offset-4 hover:text-secondary transition-colors font-semibold"
            target="_blank"
          >{{ t("authorName") }}</a>
          &copy; {{ new Date().getFullYear() }}
        </p>
        <p>
          {{ t('siteName') }} — {{ isAr ? 'جميع الحقوق محفوظة' : 'All rights reserved' }}
        </p>
      </div>
    </div>
  </footer>
</template>
