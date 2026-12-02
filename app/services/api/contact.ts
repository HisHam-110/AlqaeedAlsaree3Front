import type { ContactUsSchema } from '~/schemas/contactFormSchema'
import type { ApiEnvelope } from '~/types/landing'

export async function sendContact(formData: ContactUsSchema): Promise<ApiEnvelope<null>> {
  const { $api } = useNuxtApp()

  return await $api<ApiEnvelope<null>>('contact', {
    method: 'POST',
    body: { ...formData, phone: formData.phone || undefined },
  })
}
