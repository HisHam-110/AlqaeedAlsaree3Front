<script setup lang="ts">
import { FileText, ShieldCheck } from 'lucide-vue-next'

interface LegalSection {
  title: string
  description: string
}

const props = defineProps<{
  title: string
  content: string
  description?: string
  sections?: LegalSection[]
  kind?: 'privacy' | 'terms'
}>()

const { t } = useI18n()
const hasRemoteHtml = computed(() => Boolean(props.description && props.description.trim().length > 0))
</script>

<template>
  <section class="container py-12 md:py-16">
    <!-- Hero Banner -->
    <div
      class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#047a50] to-[#024d32] px-6 py-16 md:py-20 text-center text-white shadow-xl"
      data-aos="fade-up"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -top-16 -end-16 size-64 rounded-full bg-secondary/20 blur-3xl"
      />
      <div class="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div class="mb-5 size-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
          <ShieldCheck
            v-if="kind !== 'terms'"
            class="size-8 text-secondary"
          />
          <FileText
            v-else
            class="size-8 text-secondary"
          />
        </div>
        <h1 class="text-3xl md:text-5xl font-bold mb-4">
          {{ title }}
        </h1>
        <p class="text-white/85 text-base md:text-lg mb-5">
          {{ content }}
        </p>
        <span class="inline-flex items-center rounded-full bg-white/15 border border-white/20 px-4 py-1 text-xs sm:text-sm font-medium">
          {{ t('privacy.last_updated') }}
        </span>
      </div>
    </div>

    <!-- Content Section -->
    <div class="mt-12 max-w-4xl mx-auto">
      <div
        v-if="hasRemoteHtml"
        class="rounded-3xl bg-white border border-border p-6 sm:p-10 shadow-sm text-muted-foreground text-base md:text-lg leading-relaxed space-y-4"
        data-aos="fade-up"
        v-html="description"
      />

      <div
        v-else-if="sections?.length"
        class="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <article
          v-for="(item, idx) in sections"
          :key="item.title"
          class="group rounded-2xl bg-white border border-border/80 p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
          data-aos="fade-up"
          :data-aos-delay="(idx + 1) * 80"
        >
          <div class="flex items-center gap-3 mb-3">
            <span class="size-9 rounded-xl bg-primary/10 text-primary font-bold text-sm flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
              0{{ idx + 1 }}
            </span>
            <h2 class="text-xl font-bold text-foreground">
              {{ item.title }}
            </h2>
          </div>
          <p class="text-muted-foreground text-sm sm:text-base leading-relaxed">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
