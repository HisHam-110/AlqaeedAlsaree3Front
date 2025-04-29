export async function fetchStatistics() {
  const { data, error, loading, refresh } = await useApi('/statistics', {
    method: 'GET',
  })

  if (error.value) {
    throw useSanctumError(error.value)
  }

  return { data, loading, refresh }
}
