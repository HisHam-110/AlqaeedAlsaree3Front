import type { ApiEnvelope, LandingHome } from '~/types/landing'

/** Everything the home page shows, in one request. */
export async function fetchHome(): Promise<LandingHome> {
  const { $api } = useNuxtApp()
  const response = await $api<ApiEnvelope<LandingHome>>('home')

  return response.data
}
