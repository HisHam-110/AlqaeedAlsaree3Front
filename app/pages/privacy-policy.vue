<script setup lang="ts">
import { fetchPage } from '~/services'

const { t, tm, rt, locale } = useI18n()

const { data: page } = await useAsyncData(
  `landing-page-privacy-policy-${locale.value}`,
  async () => {
    try {
      return await fetchPage('privacy-policy')
    }
    catch {
      return null
    }
  },
)

const fallbackSections = computed(() => {
  const raw = tm('privacy.privacy_sections') as Array<{ title: unknown, description: unknown }>
  return Array.isArray(raw)
    ? raw.map(item => ({ title: rt(item.title as string), description: rt(item.description as string) }))
    : []
})

useHead(() => ({
  title: t('privacy.privacy_policy'),
}))
</script>

<template>
  <main>
    <PrivacyPolicy
      :title="t('privacy.privacy_policy')"
      :content="t('privacy.privacy_policy_title')"
      :description="page?.content ?? ''"
      :sections="fallbackSections"
      kind="privacy"
    />
  </main>
</template>
