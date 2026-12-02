<script setup lang="ts">
import { fetchPage } from '~/services'

const { t, locale } = useI18n()

const { data: page, error } = await useAsyncData(
  'landing-page-privacy-policy',
  () => fetchPage('privacy-policy'),
  { watch: [locale] },
)

useHead(() => ({
  title: t('privacy.privacy_policy'),
}))
</script>

<template>
  <main>
    <LoadingError v-if="error" />
    <PrivacyPolicy
      v-else
      :title="t('privacy.privacy_policy')"
      :content="t('privacy.privacy_policy_title')"
      :description="page?.content ?? ''"
    />
  </main>
</template>
