import type { LandingSettings } from '~/types/landing'
import { fetchSettings } from '~/services'

function emptySettings(): LandingSettings {
  return {
    logo: null,
    logo_dark: null,
    favicon: null,
    app_links: { app_store: null, google_play: null },
    social: { facebook: null, instagram: null, x: null, whatsapp: null, tiktok: null, snapchat: null },
    contact_info: { phone: null, email: null, address: null, description: null },
    seo: { title: null, description: null, og_image: null },
  }
}

/**
 * Site-wide settings, provided as `$settings`. The page still renders with the
 * bundled logos and texts when the API cannot be reached.
 */
export default defineNuxtPlugin({
  name: 'landing-settings',
  async setup(nuxtApp) {
    const state = useState<LandingSettings>('landing-settings', emptySettings)

    const load = async () => {
      try {
        state.value = await fetchSettings()
      }
      catch (error) {
        console.error('Failed to load the site settings', error)
      }
    }

    if (import.meta.server || !nuxtApp.payload.serverRendered) {
      await load()
    }

    // Some settings are translated, so they are read again with the language.
    nuxtApp.hook('i18n:localeSwitched' as never, load as never)

    const settings = new Proxy({} as LandingSettings, {
      get: (_target, key: keyof LandingSettings) => state.value[key],
    })

    return {
      provide: {
        settings,
      },
    }
  },
})
