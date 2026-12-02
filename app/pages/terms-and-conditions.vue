<script setup lang="ts">
import { fetchPage } from '~/services'

const { t, locale } = useI18n()

const { data: page, error } = await useAsyncData(
  'landing-page-terms-and-conditions',
  () => fetchPage('terms-and-conditions'),
  { watch: [locale] },
)

useHead(() => ({
  title: t('privacy.terms_conditions'),
}))
</script>

<template>
  <main>
    <LoadingError v-if="error" />
    <PrivacyPolicy
      v-else
      :title="t('privacy.terms_conditions')"
      :content="t('privacy.terms_conditions_title')"
      :description="page?.content ?? ''"
    />
  </main>
</template>
