<script setup lang="ts">
import { Clock, Headphones, Mail, MessageCircle, PhoneCall } from 'lucide-vue-next'

const { t, locale } = useI18n()
const { $settings } = useNuxtApp()
const isAr = computed(() => locale.value === 'ar')
</script>

<template>
  <section
    id="contact"
    class="py-16 md:py-20 bg-slate-50/70"
  >
    <div class="container">
      <div
        class="text-center mb-10 md:mb-12"
        data-aos="fade-up"
      >
        <h2 class="border-b-[5px] border-primary pb-2 text-foreground text-2xl sm:text-3xl md:text-4xl font-bold inline-block">
          {{ t('landing.contact.title') }}
        </h2>
        <p class="text-muted-foreground mt-4 max-w-xl mx-auto text-sm sm:text-base md:text-lg">
          {{ isAr
            ? 'فريق القائد السريع جاهز للإجابة على استفساراتك حول البيع والشراء والتوصيل في أي وقت.'
            : 'Our Quick Commander team is ready to answer your questions about buying, selling, and delivery anytime.' }}
        </p>
      </div>

      <div
        class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 bg-white border border-border/80 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xl shadow-primary/5 items-center"
        data-aos="zoom-in-up"
        data-aos-delay="100"
      >
        <!-- Expressive Contact & Support Vector Illustration -->
        <div class="lg:col-span-5 order-2 lg:order-1">
          <div class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-[#047a50] to-[#024d32] p-6 sm:p-8 text-white shadow-lg">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute -top-16 -end-16 size-48 rounded-full bg-secondary/25 blur-2xl"
            />
            <div class="relative z-10 flex flex-col items-center text-center">
              <div class="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs sm:text-sm font-semibold border border-white/20">
                <Headphones class="size-4 text-secondary" />
                <span>{{ isAr ? 'خدمة العملاء والدعم الفني' : 'Customer Care & Support' }}</span>
              </div>

              <!-- Pinterest-style Contact Illustration in Brand Colors -->
              <div class="w-full rounded-2xl bg-white p-4 shadow-md my-2">
                <img
                  src="/images/contact-us-illustration.svg"
                  :alt="isAr ? 'تواصل معنا' : 'Contact Us'"
                  class="w-full max-w-[330px] mx-auto h-auto animate-float"
                >
              </div>

              <h3 class="text-lg sm:text-xl font-bold mt-1">
                {{ isAr ? 'نسعد بتواصلك معنا في أي وقت' : 'We’re Happy to Hear From You' }}
              </h3>
              <p class="text-white/80 text-xs sm:text-sm mt-1 mb-5 max-w-xs">
                {{ isAr
                  ? 'استفسارات الطلبات، الشراكات، ودعم البائعين والمشترين.'
                  : 'Order inquiries, partnerships, and buyer & seller support.' }}
              </p>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full text-start">
                <div class="rounded-xl bg-white/10 backdrop-blur-sm p-3 border border-white/15 flex items-center gap-2.5">
                  <Clock class="size-4 text-secondary shrink-0" />
                  <span class="text-xs font-medium">
                    {{ isAr ? 'رد سريع خلال ساعات العمل' : 'Fast Response Time' }}
                  </span>
                </div>
                <div class="rounded-xl bg-white/10 backdrop-blur-sm p-3 border border-white/15 flex items-center gap-2.5">
                  <MessageCircle class="size-4 text-secondary shrink-0" />
                  <span class="text-xs font-medium">
                    {{ isAr ? 'دعم مباشر عبر واتساب' : 'Direct WhatsApp Support' }}
                  </span>
                </div>
                <div
                  v-if="$settings.contact_info?.phone"
                  class="rounded-xl bg-white/10 backdrop-blur-sm p-3 border border-white/15 flex items-center gap-2.5"
                >
                  <PhoneCall class="size-4 text-secondary shrink-0" />
                  <span
                    class="text-xs font-medium"
                    dir="ltr"
                  >{{ $settings.contact_info.phone }}</span>
                </div>
                <div
                  v-if="$settings.contact_info?.email"
                  class="rounded-xl bg-white/10 backdrop-blur-sm p-3 border border-white/15 flex items-center gap-2.5"
                >
                  <Mail class="size-4 text-secondary shrink-0" />
                  <span class="text-xs font-medium truncate">{{ $settings.contact_info.email }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="lg:col-span-7 order-1 lg:order-2">
          <div class="mb-6">
            <h3 class="text-xl sm:text-2xl font-bold text-foreground">
              {{ isAr ? 'أرسل لنا رسالتك' : 'Send Us a Message' }}
            </h3>
            <p class="text-muted-foreground text-sm mt-1">
              {{ isAr ? 'املأ البيانات التالية وسنتواصل معك في أقرب وقت.' : 'Fill out the form below and we will get back to you shortly.' }}
            </p>
          </div>
          <ContactForm class="w-full" />
        </div>
      </div>
    </div>
  </section>
</template>
