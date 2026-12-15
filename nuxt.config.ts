// https://nuxt.com/docs/api/configuration/nuxt-config
// prettier-ignore
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/fonts',
    '@nuxt/image',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    'nuxt-aos',
    '@formkit/auto-animate',
  ],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'https://alqaeed-almethaly-backend.test/api/landing/',
    },
  },
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-11-01',
  aos: {
    once: true,
    debounceDelay: 20,
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    provider: 'google',
    families: [
      {
        name: 'IBM Plex Sans Arabic',
        weights: ['400', '500', '600', '700'],
      },
      {
        name: 'Changa',
        weights: ['700', '800'],
      },
    ],
  },
  i18n: {
    strategy: 'prefix_except_default',
    lazy: true,
    locales: [
      {
        code: 'ar',
        name: 'AR',
        file: 'ar.ts',
        dir: 'rtl',
        language: 'ar-SA',
      },
      {
        code: 'en',
        name: 'EN',
        file: 'en.ts',
        dir: 'ltr',
        language: 'en-US',
      },
    ],
    defaultLocale: 'en',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      redirectOn: 'root',
    },
    baseUrl: 'https://alqaeed-alsaree.com',
  },
  image: {
    quality: 85,
    format: ['avif', 'webp'],
  },
})
