<script setup lang="ts">
import { fetchPage } from '~/services'

const { t, tm, rt, locale } = useI18n()

const { data: page } = await useAsyncData(
  `landing-page-terms-and-conditions-${locale.value}`,
  async () => {
    try {
      return await fetchPage('terms-and-conditions')
    }
    catch {
      return null
    }
  },
)

const fallbackSections = computed(() => {
  const raw = tm('privacy.terms_sections') as Array<{ title: unknown, description: unknown }>
  return Array.isArray(raw)
    ? raw.map(item => ({ title: rt(item.title as string), description: rt(item.description as string) }))
    : []
})

useHead(() => ({
  title: t('privacy.terms_conditions'),
}))
</script>

<template>
  <main>
    <PrivacyPolicy
      :title="t('privacy.terms_conditions')"
      :content="t('privacy.terms_conditions_title')"
      :description="page?.content ?? ''"
      :sections="fallbackSections"
      kind="terms"
    />
  </main>
</template>
