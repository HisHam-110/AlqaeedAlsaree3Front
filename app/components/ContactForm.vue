<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { useToast } from '@/components/ui/toast'
import {
  createContactUsSchema,
  type ContactUsSchema,
} from '@/schemas/contactFormSchema'
import { sendContact } from '@/services/api/contact'

const { t } = useI18n()
const { toast } = useToast()

const formSchema = toTypedSchema(createContactUsSchema())

const { handleSubmit, resetForm, setErrors } = useForm<ContactUsSchema>({
  validationSchema: formSchema,
})

const isSubmitting = ref(false)

const onSubmit = handleSubmit(async (values) => {
  if (isSubmitting.value) return

  isSubmitting.value = true

  try {
    await sendContact(values)

    toast({
      title: t('forms.contact.success_title'),
      description: t('forms.contact.success_message'),
      variant: 'default',
    })

    // Reset form after successful submission
    resetForm()
  }
  catch (error) {
    const { errors, message } = useSanctumError(error)
    setErrors(errors)

    toast({
      title: t('forms.contact.error_title'),
      description: message || t('forms.contact.error_message'),
      variant: 'destructive',
    })
  }
  finally {
    isSubmitting.value = false
  }
})
</script>

<template>
  <form @submit.prevent="onSubmit">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
      <!-- name -->
      <AppFormField
        name="name"
        required
      >
        <template #default="{ componentField }">
          <div class="relative">
            <span class="absolute start-3.5 top-1/2 -translate-y-1/2 text-primary/70 pointer-events-none">
              <Icon
                name="mdi:account-outline"
                class="size-5"
              />
            </span>
            <Input
              type="text"
              class="h-12 sm:h-13 ps-11 rounded-xl bg-slate-50/80 text-base placeholder:text-muted-foreground/70 border-border/80 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:border-primary transition-all"
              :placeholder="t('forms.contact.full_name')"
              v-bind="componentField"
              :disabled="isSubmitting"
            />
          </div>
        </template>
      </AppFormField>

      <!-- phone -->
      <AppFormField name="phone">
        <template #default="{ componentField }">
          <div class="relative">
            <span class="absolute start-3.5 top-1/2 -translate-y-1/2 text-primary/70 pointer-events-none">
              <Icon
                name="mdi:phone-outline"
                class="size-5"
              />
            </span>
            <Input
              type="tel"
              class="h-12 sm:h-13 ps-11 rounded-xl bg-slate-50/80 text-base placeholder:text-muted-foreground/70 border-border/80 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:border-primary transition-all"
              :placeholder="t('forms.contact.phone')"
              v-bind="componentField"
              :disabled="isSubmitting"
            />
          </div>
        </template>
      </AppFormField>

      <!-- email -->
      <div class="sm:col-span-2">
        <AppFormField
          name="email"
          required
        >
          <template #default="{ componentField }">
            <div class="relative">
              <span class="absolute start-3.5 top-1/2 -translate-y-1/2 text-primary/70 pointer-events-none">
                <Icon
                  name="mdi:email-outline"
                  class="size-5"
                />
              </span>
              <Input
                type="email"
                class="h-12 sm:h-13 ps-11 rounded-xl bg-slate-50/80 text-base placeholder:text-muted-foreground/70 border-border/80 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:border-primary transition-all"
                :placeholder="t('forms.contact.email')"
                v-bind="componentField"
                :disabled="isSubmitting"
              />
            </div>
          </template>
        </AppFormField>
      </div>

      <!-- message -->
      <div class="sm:col-span-2">
        <AppFormField
          name="message"
          required
        >
          <template #default="{ componentField }">
            <div class="relative">
              <span class="absolute start-3.5 top-3.5 text-primary/70 pointer-events-none">
                <Icon
                  name="mdi:message-outline"
                  class="size-5"
                />
              </span>
              <Textarea
                v-bind="componentField"
                :placeholder="t('forms.contact.message')"
                class="resize-none ps-11 pt-3 rounded-xl bg-slate-50/80 text-base placeholder:text-muted-foreground/70 border-border/80 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-primary/25 focus-visible:border-primary transition-all"
                rows="5"
                :disabled="isSubmitting"
              />
            </div>
          </template>
        </AppFormField>
      </div>

      <div class="sm:col-span-2 pt-2">
        <Button
          type="submit"
          size="lg"
          class="w-full sm:w-auto sm:min-w-[220px] text-base sm:text-lg font-bold"
          :disabled="isSubmitting"
        >
          <template v-if="isSubmitting">
            <span class="i-lucide-loader-2 animate-spin" />
            {{ t("forms.contact.sending") }}
          </template>
          <template v-else>
            <Icon
              name="mdi:send"
              class="size-5 rtl:rotate-180"
            />
            {{ t("forms.contact.send") }}
          </template>
        </Button>
      </div>
    </div>
  </form>
</template>
