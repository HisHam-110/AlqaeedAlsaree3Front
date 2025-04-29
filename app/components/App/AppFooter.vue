<script setup lang="ts">
import logo from '@/assets/images/logo.svg'
import { useNuxtApp } from '#app'

const { t } = useI18n()
const { author } = useAppConfig()
const { $settings } = useNuxtApp()
const config = useRuntimeConfig()

const apiBase = config.public.apiBase
</script>

<template>
  <footer class="bg-primary text-white pt-32">
    <div class="container">
      <div class="mx-auto text-center px-4">
        <h2 class="text-2xl lg:text-3xl font-medium mb-16">
          {{ t("footer.download_now") }}
        </h2>
        <!-- download -->
        <div class="flex justify-center flex-wrap gap-4 mb-6">
          <GooglePlayBadge class="!bg-black" />
          <AppStoreBadge class="!bg-black" />
        </div>
        <!-- develop by -->
        <p class="text-xl my-14">
          {{ t("footer.developed_by") }}
          <a
            :href="author.url"
            class="underline"
            target="_blank"
          >{{
            t("authorName")
          }}</a>
          &copy; {{ new Date().getFullYear() }}
        </p>
      </div>
    </div>
    <hr class="mx-8">
    <div class="mt-6 py-6">
      <div
        class="container"
      >
        <div class="grid grid-cols-1 md:grid-cols-3 place-content-between gap-4">
          <div class="flex md:justify-start justify-center">
            <img
              :src="$settings.footer_logo?apiBase + $settings.footer_logo:logo"
              alt="Alqaeed Alsarei Logo"
              width="144"
              height="44"
            >
          </div>

          <div
            class="flex justify-center items-center gap-5 md:gap-10 text-base lg:text-lg"
          >
            <!-- term -->
            <NuxtLinkLocale
              to="/terms-of-use"
              class="hover:underline underline-offset-8"
            >
              {{ t('footer.privacy_policy') }}
            </NuxtLinkLocale>
            <!-- privacy -->
            <NuxtLinkLocale
              to="/terms-and-conditions"
              class="hover:underline underline-offset-8"
            >
              {{ t('footer.terms') }}
            </NuxtLinkLocale>
          </div>

          <div class="flex justify-center md:justify-end items-center gap-2 md:gap-4">
            <!-- twitter -->
            <NuxtLink
              :to="$settings.x_link??''"
              external
              target="_blank"
              class="text-white flex justify-center items-center size-10 border rounded-full p-2 hover:bg-white/10 transition-colors duration-300"
            ><Icon
              name="mdi:twitter"
              size="20"
            /></NuxtLink>
            <!-- instagram -->
            <NuxtLink
              :to="$settings.insta_link??''"
              external
              target="_blank"
              class="text-white flex justify-center items-center size-10 border rounded-full p-2 hover:bg-white/10 transition-colors duration-300"
            ><Icon
              name="mdi:instagram"
              size="20"
            /></NuxtLink>
            <!-- facebook -->
            <NuxtLink
              :to="$settings.facebook_link??''"
              external
              target="_blank"
              class="text-white flex justify-center items-center size-10 border rounded-full p-2 hover:bg-white/10 transition-colors duration-300"
            ><Icon
              name="ri:facebook-fill"
              size="20"
            /></NuxtLink>
            <!-- whatsapp -->
            <NuxtLink
              :to="`https://api.whatsapp.com/send?phone=${$settings.whatsapp_number??''}`"
              external
              target="_blank"
              class="text-white flex justify-center items-center size-10 border rounded-full p-2 hover:bg-white/10 transition-colors duration-300"
            ><Icon
              name="mdi:whatsapp"
              size="20"
            /></NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
