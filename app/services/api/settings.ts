import type { ApiEnvelope, LandingSettings } from '~/types/landing'

export async function fetchSettings(): Promise<LandingSettings> {
  const { $api } = useNuxtApp()
  const response = await $api<ApiEnvelope<LandingSettings>>('settings')

  return response.data
}
