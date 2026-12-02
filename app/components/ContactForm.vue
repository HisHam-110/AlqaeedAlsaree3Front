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
    <div class="grid grid-cols-1 gap-6 mb-8">
      <!-- name -->
      <AppFormField
        name="name"
        required
      >
        <template #default="{ componentField }">
          <div class="relative">
            <span class="absolute start-3 top-[55%] -translate-y-1/2 text-muted-foreground">
              <Icon
                name="mdi:account-outline"
                class="w-7 h-10 text-gray-400"
              />
            </span>
            <Input
              type="text"
              class="py-7 ps-10 text-lg placeholder:text-muted-foreground/75 border-border focus-visible:ring-border"
              :placeholder="t('forms.contact.full_name')"
              v-bind="componentField"
              :disabled="isSubmitting"
            />
          </div>
        </template>
      </AppFormField>
      <!-- email -->
      <AppFormField
        name="email"
        required
      >
        <template #default="{ componentField }">
          <div class="relative">
            <span class="absolute start-3 top-[55%] -translate-y-1/2 text-muted-foreground">
              <Icon
                name="mdi:email-outline"
                class="w-6 h-6 text-gray-400"
              />
            </span>
            <Input
              type="email"
              class="py-7 ps-10 text-lg placeholder:text-muted-foreground/75 border-border focus-visible:ring-border"
              :placeholder="t('forms.contact.email')"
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
            <span class="absolute start-3 top-[55%] -translate-y-1/2 text-muted-foreground">
              <Icon
                name="mdi:phone-outline"
                class="w-6 h-6 text-gray-400"
              />
            </span>
            <Input
              type="tel"
              class="py-7 ps-10 text-lg placeholder:text-muted-foreground/75 border-border focus-visible:ring-border"
              :placeholder="t('forms.contact.phone')"
              v-bind="componentField"
              :disabled="isSubmitting"
            />
          </div>
        </template>
      </AppFormField>
      <!-- message -->
      <AppFormField
        name="message"
        required
      >
        <template #default="{ componentField }">
          <div class="relative">
            <span class="absolute start-3 top-3 text-muted-foreground">
              <Icon
                name="mdi:message-outline"
                class="w-6 h-6 text-gray-400"
              />
            </span>
            <Textarea
              v-bind="componentField"
              :placeholder="t('forms.contact.message')"
              class="resize-none ps-10 text-lg placeholder:text-muted-foreground/75 border-border focus-visible:ring-border"
              rows="7"
              :disabled="isSubmitting"
            />
          </div>
        </template>
      </AppFormField>

      <Button
        type="submit"
        size="lg"
        class="bg-primary text-white w-full md:w-52 text-xl font-bold"
        :disabled="isSubmitting"
      >
        <template v-if="isSubmitting">
          <span class="i-lucide-loader-2 animate-spin mr-2" />
          {{ t("forms.contact.sending") }}
        </template>
        <template v-else>
          {{ t("forms.contact.send") }}
        </template>
      </Button>
    </div>
  </form>
</template>
