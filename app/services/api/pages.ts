import type { ApiEnvelope, PageSlug, StaticPage } from '~/types/landing'

export async function fetchPage(slug: PageSlug): Promise<StaticPage> {
  const { $api } = useNuxtApp()
  const response = await $api<ApiEnvelope<StaticPage>>(`pages/${slug}`)

  return response.data
}
