<script setup lang="ts">
import { ShieldCheck, Star } from 'lucide-vue-next'
import type { About } from '~/types/landing'
import FeaturesSkeleton from '@/components/Skeltons/FeaturesSkelton.vue'

defineProps<{
  about?: About
  loading?: boolean
}>()

const { locale } = useI18n()
const isAr = computed(() => locale.value === 'ar')
</script>

<template>
  <section
    id="about"
    class="py-12 sm:py-16 md:py-20 overflow-hidden"
  >
    <FeaturesSkeleton v-if="loading" />
    <div
      v-else-if="about"
      class="container"
    >
      <div
        class="lg:grid lg:grid-cols-2 gap-10 flex justify-center items-center flex-col"
      >
        <div
          class="flex justify-center"
          data-aos="zoom-in"
        >
          <NuxtImg
            v-if="about.image"
            :src="about.image"
            alt="About Image"
            width="330"
            height="580"
            quality="95"
            format="webp"
            class="max-h-[560px] w-auto rounded-[2rem] shadow-2xl"
          />
          <div
            v-else
            class="relative flex items-center justify-center py-4 sm:py-6 px-2 sm:px-8 max-w-full"
          >
            <!-- Emerald & amber ambient animated glow -->
            <div
              aria-hidden="true"
              class="absolute inset-6 rounded-full bg-primary/15 blur-3xl -z-10 animate-ambient-slow"
            />
            <div
              aria-hidden="true"
              class="absolute -bottom-4 inset-x-10 h-32 rounded-full bg-secondary/15 blur-3xl -z-10 animate-ambient-reverse"
            />

            <!-- Main App Details Phone Mockup -->
            <div class="relative z-10 scale-90 sm:scale-95 md:scale-100 animate-float">
              <AppPhoneMockup screen="details" />
            </div>

            <!-- Floating Livestock Category Card (Top Start) -->
            <div class="hidden sm:flex items-center gap-2.5 absolute top-8 start-0 md:-start-2 z-20 rounded-2xl bg-white p-2.5 shadow-xl border border-border/80">
              <img
                src="/images/mockups/livestock.jpg"
                alt="المواشي"
                class="size-12 rounded-xl object-cover"
              >
              <div class="text-start pe-2">
                <p class="text-xs font-bold text-foreground">
                  {{ isAr ? 'قسم المواشي' : 'Livestock' }}
                </p>
                <p class="text-[11px] font-semibold text-primary">
                  {{ isAr ? 'توصيل آمن ومضمون' : 'Safe Delivery' }}
                </p>
              </div>
            </div>

            <!-- Floating Furniture Card (Bottom End) -->
            <div class="hidden sm:flex items-center gap-2.5 absolute bottom-10 end-0 md:-end-2 z-20 rounded-2xl bg-white p-2.5 shadow-xl border border-border/80">
              <img
                src="/images/mockups/sofa.jpg"
                alt="الأثاث"
                class="size-12 rounded-xl object-cover"
              >
              <div class="text-start pe-2">
                <p class="text-xs font-bold text-foreground">
                  {{ isAr ? 'أثاث ومفروشات' : 'Furniture' }}
                </p>
                <div class="flex items-center gap-1 text-[11px] font-bold text-amber-500">
                  <Star class="size-3 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                </div>
              </div>
            </div>

            <!-- Floating Verified Seller Pill -->
            <div class="hidden sm:inline-flex items-center gap-1.5 absolute bottom-24 start-0 md:-start-3 z-20 rounded-full bg-primary text-white px-3.5 py-1.5 text-xs font-bold shadow-lg">
              <ShieldCheck class="size-4 text-secondary" />
              <span>{{ isAr ? 'بائعون موثوقون' : 'Verified Sellers' }}</span>
            </div>
          </div>
        </div>
        <div class="text-center lg:text-start">
          <div
            class="text-4xl 4xl:text-5xl font-bold text-primary mb-4 pt-7"
            data-aos="fade-up"
          >
            <h2
              class="text-neutral-800 inline-block text-pretty leading-relaxed"
            >
              {{ about.title }}
            </h2>
          </div>
          <p
            class="text-muted-foreground mb-10 text-xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            {{ about.description }}
          </p>

          <div class="text-neutral-800 font-medium text-2xl">
            <ul class="flex flex-col space-y-4">
              <li
                v-for="(item, index) in about.items"
                :key="`about-${index}`"
                class="flex items-center gap-6 p-3 rounded-xl hover:bg-primary/5 transition-colors duration-300"
                data-aos="fade-up"
                :data-aos-delay="(index + 1) * 120"
              >
                <NuxtImg
                  :src="item.icon || '/icons/success.svg'"
                  alt=""
                  class="size-6 shrink-0"
                />
                <div class="text-start">
                  <p>{{ item.title }}</p>
                  <p class="text-base font-normal text-muted-foreground">
                    {{ item.description }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
