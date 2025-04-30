<script setup>
const { locale } = useI18n()
const { $settings } = useNuxtApp()
</script>

<template>
  <section
    id="promo"
    class="bg-primary text-white text-center py-16"
  >
    <div class="container">
      <!-- header -->
      <h2
        class="text-2xl md:text-3xl font-bold"
        data-aos="fade-up"
      >
        {{ $settings.Service_Description[locale] }}
      </h2>
      <p
        class="text-md text-balance mt-4"
        data-aos="fade-up"
      >
        {{ $settings.InvitationـDescription[locale] }}
      </p>
      <!-- images & screens -->
      <div
        class="mt-10 flex justify-center"
        data-aos="zoom-in"
      >
        <NuxtImg
          :src="
            locale === 'ar'
              ? '/images/screens/promo-sm-screen-ar.png'
              : '/images/screens/promo-sm-screen-en.png'
          "
          alt="Promo Image"
          format="webp"
          width="355"
          height="717"
          class="lg:hidden"
        />

        <NuxtImg
          :src="
            locale === 'ar'
              ? $settings.Group_image
              : $settings.Group_image_english
          "
          alt="Promo Image"
          format="webp"
          width="1656"
          height="785"
          class="hidden lg:block"
        />
      </div>
      <!-- download the app -->
      <div
        class="mt-5 text-center"
        data-aos="zoom-in"
      >
        <p class="text-2xl my-12">
          {{ $settings.contact_Description[locale] }}
        </p>
        <div class="flex flex-wrap justify-center items-center gap-y-4 gap-x-8">
          <AppStoreBadge />
          <GooglePlayBadge />
        </div>
      </div>
    </div>
  </section>
</template>
