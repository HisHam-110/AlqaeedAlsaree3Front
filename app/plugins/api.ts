export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const cookie = useCookie('i18n_locale')

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    timeout: 3000,
    onRequest({ options }) {
      const i18n = nuxtApp.$i18n as { locale?: { value: string } } | undefined
      const lang = i18n?.locale?.value || cookie.value || 'ar'

      options.headers.set('Accept', 'application/json')
      options.headers.set('Accept-Language', lang)
    },
  })

  return {
    provide: {
      api,
    },
  }
})
