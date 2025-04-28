export async function fetchSettings() {
  const { data, error, loading, refresh } = await useApi('/settings', {
    method: 'GET',
  })

  if (error.value) {
    throw useSanctumError(error.value)
  }

  return { data, loading, refresh }
}
