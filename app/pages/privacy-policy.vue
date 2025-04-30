<script setup>
const { t, locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <main>
    <PrivacyPolicy
      :title="t('privacy.privacy_policy')"
      :content="t('privacy.privacy_policy')"
      :description="$settings.privacy[locale]"
    />
  </main>
</template>