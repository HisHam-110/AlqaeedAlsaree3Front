import { z } from 'zod'

// contact us schema
export function createContactUsSchema() {
  const { t } = useI18n()
  return z.object({
    name: z.string({
      required_error: t('forms.contact.required_error'),
    }).min(2, t('forms.contact.name_error')).max(50, t('forms.contact.name_error')),
    email: z.string({
      required_error: t('forms.contact.required_error'),
    }).email(t('forms.contact.email_error')),
    // Optional, but a Saudi mobile number when given.
    phone: z.string()
      .regex(/^(\+?966|0)?5\d{8}$/, t('forms.contact.phone_error'))
      .or(z.literal(''))
      .optional(),
    message: z.string({
      required_error: t('forms.contact.required_error'),
    }).min(10, t('forms.contact.message_error')).max(1000, t('forms.contact.message_error')),
  })
}

export type ContactUsSchema = z.infer<ReturnType<typeof createContactUsSchema>>
