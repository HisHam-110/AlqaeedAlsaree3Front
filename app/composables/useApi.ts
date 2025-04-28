import type { NitroFetchOptions, NitroFetchRequest } from 'nitropack'
import { useNuxtApp } from '#app'

export async function useApi<T>(url: string, options?: NitroFetchOptions<NitroFetchRequest>) {
  const { $api } = useNuxtApp()
  const data = shallowRef<T | null>(null)
  const error = shallowRef<Error | null>(null)
  const loading = ref<boolean>(false)

  const fetchData = async () => {
    loading.value = true
    error.value = null

    try {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      data.value = await $api<T>(
        url,
        options as NitroFetchOptions<NitroFetchRequest>,
      )
    }
    catch (err) {
      error.value = err as Error
    }
    finally {
      loading.value = false
    }
  }

  await fetchData()

  return { data, error, loading, refresh: fetchData }
}
