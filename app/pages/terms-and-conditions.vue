<script setup>
const { t, locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <main>
    <PrivacyPolicy
      :title="t('privacy.terms_conditions')"
      :content="t('privacy.terms_conditions_title')"
      :description="$settings.terms_conditions[locale]"
    />
  </main>
</template>
