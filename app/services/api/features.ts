export async function fetchFeatures() {
  const { data, error, loading, refresh } = await useApi('/services', {
    method: 'GET',
  })

  if (error.value) {
    throw useSanctumError(error.value)
  }

  return { data, loading, refresh }
}
