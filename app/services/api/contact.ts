import type { ContactUsSchema } from '~/schemas/contactFormSchema'

export async function sendContactForm(formData: ContactUsSchema) {
  const { data, error, loading, refresh } = await useApi('/contact', {
    method: 'POST',
    body: formData,
  })

  if (error.value) {
    throw useSanctumError(error.value)
  }

  return { data, loading, refresh } as const
}
