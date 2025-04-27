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
  ],
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBase: 'http://landing.alqaeed-alsaree.tharadtech.com/api/',
    },
  },
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-11-01',
  eslint: {
    config: {
      stylistic: true,
    },
  },

  fonts: {
    provider: 'google',
    families: [
      {
        name: 'Almarai',
        weights: ['400', '500', '700'],
      },
    ],
  },
  // i18n: {
  //   strategy: 'prefix_except_default',
  //   lazy: true,
  //   locales: [
  //     {
  //       code: 'ar',
  //       name: 'AR',
  //       file: 'ar.ts',
  //       dir: 'rtl',
  //       language: 'ar-SA',
  //     },
  //     {
  //       code: 'en',
  //       name: 'EN',
  //       file: 'en.ts',
  //       dir: 'ltr',
  //       language: 'en-US',
  //     },
  //   ],
  //   defaultLocale: 'en',
  //   detectBrowserLanguage: {
  //     useCookie: true,
  //     cookieKey: 'i18n_locale',
  //     redirectOn: 'root',
  //   },
  //   baseUrl: 'https://alqaeed-alsaree-app.com',
  // },

  image: {
    quality: 85,
    format: ['avif', 'webp'],
  },
})
