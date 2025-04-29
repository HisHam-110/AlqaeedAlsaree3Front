<script setup lang="ts">
import { useI18n, useSectionVisibility } from '#imports'
import logo from '@/assets/images/logo.svg'
import mobileLogo from '@/assets/images/mobile-logo.svg'
import { useNuxtApp } from '#app'

const { t, locale } = useI18n()
const route = useRoute()
const isRtl = computed(() => locale.value === 'ar')
const { $settings } = useNuxtApp()
const config = useRuntimeConfig()

const apiBase = config.public.apiBase
const sections = computed(() => [
  { id: 'hero', to: '/#hero', label: t('nav.home') },
  { id: 'features', to: '/#features', label: t('nav.features') },
  { id: 'about', to: '/#about', label: t('nav.about') },
  { id: 'contact', to: '/#contact', label: t('nav.contact') },
])

const isOpen = ref<boolean>(false)

const { isActiveSection, scrollToSection } = useSectionVisibility(sections, {
  validPaths: ['/', '/ar'],
  updateHash: true,
  threshold: 0.3,
  rootMargin: '-80px 0px -80px 0px',
})
// Close mobile menu when route changes
watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)
</script>

<template>
  <header
    class="sticky top-0 z-50 bg-background/95 backdrop-blur-lg py-4 shadow-sm"
  >
    <div class="container">
      <div class="flex items-center justify-between gap-4 md:gap-6">
        <NuxtLinkLocale
          to="/"
          class="flex items-center focus-visible:outline-none"
        >
          <img
            :src="$settings.header_logo?apiBase + $settings.header_logo:logo"
            alt="AlQaeed Logo"
            width="144"
            height="44"
            class="hidden sm:block"
          >
          <img
            :src="$settings.header_logo?apiBase + $settings.header_logo:mobileLogo"
            alt="AlQaeed Logo"
            width="44"
            height="44"
            class="sm:hidden"
          >
        </NuxtLinkLocale>
        <!--  Mobile Menu  -->
        <div
          class="flex lg:hidden items-center bg-background/95 backdrop-blur-lg order-last"
        >
          <Sheet v-model:open="isOpen">
            <SheetTrigger as-child>
              <Icon
                name="heroicons-outline:menu-alt-1"
                :class="[
                  'cursor-pointer',
                  {
                    'rotate-180': !isRtl,
                  },
                ]"
                size="32"
                @click="isOpen = true"
              />
            </SheetTrigger>
            <SheetContent
              :side="isRtl ? 'right' : 'left'"
              class="flex flex-col justify-between"
            >
              <div>
                <SheetHeader class="mb-8">
                  <SheetTitle class="flex items-center justify-between">
                    <NuxtLinkLocale
                      to="/"
                      class="flex items-center focus-visible:outline-none"
                    >
                      <img
                        :src="$settings.header_logo?apiBase + $settings.header_logo:logo"
                        alt="AlQaeed Logo"
                        width="140"
                        height="40"
                      >
                    </NuxtLinkLocale>
                  </SheetTitle>
                </SheetHeader>
                <div class="flex flex-col gap-5">
                  <Button
                    v-for="{ to, label, id } in sections"
                    :key="label"
                    as-child
                    variant="link"
                    class="relative justify-start text-2xl hover:no-underline"
                  >
                    <NuxtLinkLocale
                      :to="to"
                      :class="[
                        'relative before:content-[\'\'] before:absolute before:start-0 before:w-0.5 before:h-full before:transition-all',
                        isActiveSection(id)
                          ? 'before:bg-secondary text-secondary'
                          : 'before:bg-transparent hover:before:bg-secondary/25',
                      ]"
                      @click="scrollToSection(id)"
                    >
                      {{ label }}
                    </NuxtLinkLocale>
                  </Button>
                </div>
                <div class="flex flex-col gap-4 mt-14">
                  <Button
                    as-child
                    size="lg"
                  >
                    <NuxtLinkLocale
                      to="#contact"
                      external
                      @click="scrollToSection('contact')"
                    >
                      {{ t("nav.contact_us") }}
                    </NuxtLinkLocale>
                  </Button>

                  <AppLangSwitcher @change="isOpen = false" />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <!--  Desktop Menu  -->
        <NavigationMenu class="hidden lg:block">
          <NavigationMenuList class="flex items-center gap-6">
            <NavigationMenuItem
              v-for="{ to, label, id } in sections"
              :key="label"
            >
              <NavigationMenuLink
                as-child
                class="navigation-menu-link"
              >
                <NuxtLinkLocale
                  :to="to"
                  :class="[
                    'relative transition-colors text-xl cursor-pointer hover:text-secondary hover:no-underline before:w-0 before:h-0.5 before:transition-all before:duration-300 before:ease-in-out before:absolute before:start-0 before:-bottom-2 before:z-10',
                    isActiveSection(id)
                      ? 'active text-secondary before:bg-secondary before:w-8 before:opacity-100'
                      : 'before:opacity-0 before:bg-transparent hover:before:bg-secondary hover:before:w-8 hover:before:opacity-100',
                  ]"
                  @click="scrollToSection(id)"
                >
                  {{ label }}
                </NuxtLinkLocale>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div class="ms-auto lg:ms-0 hidden sm:flex items-center gap-4">
          <AppLangSwitcher @change="isOpen = false" />

          <Button
            as-child
            size="lg"
            class="hidden md:flex"
          >
            <NuxtLinkLocale
              to="#contact"
              external
              @click="scrollToSection('contact')"
            >
              {{ t("nav.contact_us") }}
            </NuxtLinkLocale>
          </Button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Styling for desktop menu active links with ::after pseudo-element */
.navigation-menu-link a {
  position: relative;
}

.navigation-menu-link a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -16px;
  width: 0;
  height: 2px;
  background-color: theme("colors.primary.DEFAULT");
  opacity: 0;
  transition:
    width 0.3s ease,
    opacity 0.3s ease;
  margin: 0 auto;
}

.navigation-menu-link a:hover::after {
  width: 40px;
  opacity: 0.5;
}

.navigation-menu-link a.active::after {
  width: 40px;
  opacity: 1;
}

/* Mobile menu active state */
.nuxt-link-locale.before\:bg-primary {
  font-weight: 500;
}
</style>
