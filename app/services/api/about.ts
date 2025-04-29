export async function fetchAbout() {
  const { data, error, loading, refresh } = await useApi('/about-us', {
    method: 'GET',
  })

  if (error.value) {
    throw useSanctumError(error.value)
  }

  return { data, loading, refresh }
}
