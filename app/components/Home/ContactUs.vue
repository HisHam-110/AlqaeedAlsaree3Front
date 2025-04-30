<script setup>
const { locale } = useI18n()
</script>

<template>
  <section
    id="contact"
    class="py-16"
  >
    <div class="container">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-16 py-16">
        <!-- image -->
        <div
          class="lg:col-span-2 flex justify-center lg:justify-start items-center lg:items-start flex-col order-2 lg:order-1"
        >
          <NuxtImg
            data-aos="fade-up"
            src="/images/screens/contact.png"
            alt="contact us"
            height="430"
            width="416"
            format="webp"
            :class="locale === 'en' && 'scale-x-[-1]' "
          />
        </div>
        <!-- form -->
        <div class="lg:col-span-3 order-1 lg:order-2">
          <ContactForm class="max-w-2xl" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
