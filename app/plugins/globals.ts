import { fetchSettings } from '@/services'

export default defineNuxtPlugin(async () => {
  const settings: Record<string, unknown> = {}
  try {
    const { data } = await fetchSettings()

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    if (Array.isArray(data?.value?.data)) {
    // Convert array to an object { key: value }
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
      data.value.data.forEach((item: { key: string, value: unknown }) => {
        settings[item.key] = item.value
      })
    }
  }
  catch (error) {
    console.error(error)
  }

  return {
    provide: {
      settings: settings,
    },
  }
})
