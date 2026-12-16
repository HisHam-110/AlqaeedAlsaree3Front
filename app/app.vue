<script setup lang="ts">
import { ConfigProvider } from 'reka-ui'
import { useSeoMeta, useHead, useLocaleHead, useI18n } from '#imports'

const { t } = useI18n()
const head = useLocaleHead()

const { $settings } = useNuxtApp()

// The administrator's texts come first, the bundled translations otherwise.
const title = computed(() => $settings.seo.title || t('meta.title'))
const description = computed(() => $settings.seo.description || t('meta.description'))
const metaDescription = computed(() => $settings.seo.description || t('meta.metaDescription'))

// Define SEO data
useSeoMeta({
  ogImage: () => $settings.seo.og_image || '/images/og.png?v=2',
  twitterImage: () => $settings.seo.og_image || '/images/og.png?v=2',
  twitterCard: 'summary_large_image',
  themeColor: '#04905F',
  author: 'Tharad Tech',
})

// Setup links and icons
useHead(() => ({
  link: $settings.favicon
    ? [{ rel: 'icon', href: $settings.favicon }]
    : [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg?v=2' },
        { rel: 'shortcut icon', href: '/favicon.ico?v=2' },
        { rel: 'icon', type: 'image/png', href: '/favicon-96x96.png?v=2', sizes: '96x96' },
        { rel: 'icon', type: 'image/png', href: '/favicon-192x192.png?v=2', sizes: '192x192' },
        { rel: 'apple-touch-icon', href: '/favicon-180x180.png?v=2', sizes: '180x180' },
        { rel: 'icon', type: 'image/png', href: '/favicon-512x512.png?v=2', sizes: '512x512' },
      ],
}))
</script>

<template>
  <div>
    <Html
      :lang="head?.htmlAttrs?.lang"
      :dir="head?.htmlAttrs?.dir"
    >
      <Head>
        <Title>{{ title }}</Title>

        <!-- Check if links exist before repeating -->
        <template v-if="head?.link">
          <template
            v-for="(link, index) in head.link"
            :key="index"
          >
            <Link
              :rel="link.rel"
              :href="link.href"
              :hreflang="link.hreflang"
            />
          </template>
        </template>

        <!-- Meta data -->
        <Meta
          name="description"
          :content="description"
        />
        <Meta
          property="og:title"
          :content="title"
        />
        <Meta
          property="og:description"
          :content="metaDescription"
        />
        <Meta
          property="twitter:title"
          :content="title"
        />
        <Meta
          property="twitter:description"
          :content="metaDescription"
        />

        <!-- Check if meta data exists before repeating -->
        <template v-if="head?.meta">
          <template
            v-for="(meta, index) in head.meta"
            :key="index"
          >
            <Meta
              :property="meta.property"
              :content="meta.content"
            />
          </template>
        </template>
      </Head>

      <Body>
        <NuxtLoadingIndicator />
        <ConfigProvider :dir="head?.htmlAttrs?.dir as any">
          <div>
            <NuxtLayout>
              <NuxtPage />
            </NuxtLayout>
            <ClientOnly>
              <Toaster />
            </ClientOnly>
          </div>
        </ConfigProvider>
      </Body>
    </Html>
  </div>
</template>
