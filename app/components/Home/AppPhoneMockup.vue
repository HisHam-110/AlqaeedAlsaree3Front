<script setup lang="ts">
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  Heart,
  Home,
  LayoutGrid,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  User,
  Wifi,
  BatteryFull,
  Signal,
  ShieldCheck,
} from 'lucide-vue-next'

export type AppScreenType = 'driver' | 'home' | 'details' | 'search' | 'filter' | 'favorites'

defineProps<{
  screen: AppScreenType
}>()
</script>

<template>
  <div
    dir="rtl"
    class="relative mx-auto w-[272px] sm:w-[290px] aspect-[9/18.6] rounded-[2.6rem] bg-zinc-900 p-[9px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] ring-1 ring-white/15 select-none text-right font-sans"
  >
    <!-- Side buttons (decorative) -->
    <div class="absolute -start-[2px] top-24 h-8 w-[2px] rounded-s bg-zinc-700" />
    <div class="absolute -start-[2px] top-36 h-12 w-[2px] rounded-s bg-zinc-700" />
    <div class="absolute -end-[2px] top-28 h-14 w-[2px] rounded-e bg-zinc-700" />

    <!-- Screen Viewport -->
    <div class="relative flex h-full w-full flex-col overflow-hidden rounded-[2.1rem] bg-slate-50 text-zinc-900">
      <!-- Status Bar + Dynamic Island -->
      <div
        v-if="screen !== 'driver'"
        class="relative z-20 flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] font-bold"
        :class="screen === 'details' ? 'bg-zinc-900/40 text-white backdrop-blur-sm' : 'bg-[#04905F] text-white'"
      >
        <span>9:41</span>
        <div class="h-[18px] w-[74px] rounded-full bg-zinc-950 flex items-center justify-end px-2">
          <span class="size-2 rounded-full bg-zinc-800 ring-1 ring-zinc-700" />
        </div>
        <div class="flex items-center gap-1">
          <Signal class="size-2.5" />
          <Wifi class="size-2.5" />
          <BatteryFull class="size-3" />
        </div>
      </div>

      <!-- SCREEN 0: OFFICIAL FIGMA DRIVER SCREEN -->
      <template v-if="screen === 'driver'">
        <div class="flex-1 overflow-hidden bg-white">
          <img
            src="/images/screens/driver-screen.png"
            alt="تطبيق السائق - تلقي الطلبات"
            class="w-full h-full object-cover object-top"
          >
        </div>
      </template>

      <!-- SCREEN 1: HOME -->
      <template v-else-if="screen === 'home'">
        <div class="bg-[#04905F] px-3.5 pt-1.5 pb-4 rounded-b-2xl text-white">
          <div class="flex items-center justify-between mb-2.5">
            <div class="flex items-center gap-2">
              <div class="size-7 rounded-full bg-white/20 flex items-center justify-center text-[11px] font-bold border border-white/30">
                م
              </div>
              <div>
                <p class="text-[8px] text-white/80 leading-none">
                  مرحباً
                </p>
                <p class="text-[11px] font-bold leading-tight">
                  محمد علي!
                </p>
              </div>
            </div>
            <div class="size-7 rounded-full bg-white/15 flex items-center justify-center">
              <Bell class="size-3.5" />
            </div>
          </div>
          <div class="flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-zinc-400">
            <Search class="size-3 text-[#04905F]" />
            <span class="text-[10px]">ابحث عن مواشي، أثاث، أعلاف...</span>
          </div>
        </div>

        <div class="flex-1 overflow-hidden px-3 py-2.5 space-y-2.5">
          <!-- Promo Banner -->
          <div class="relative h-[78px] w-full overflow-hidden rounded-xl shadow-sm">
            <img
              src="/images/mockups/livestock.jpg"
              alt="عروض المواشي"
              class="h-full w-full object-cover"
            >
            <div class="absolute inset-0 bg-gradient-to-l from-black/75 via-black/40 to-transparent p-2.5 flex flex-col justify-between items-start text-white">
              <p class="text-[11px] font-bold leading-tight">
                خصومات تصل إلى 70%
              </p>
              <span class="rounded-md bg-[#04905F] px-2.5 py-0.5 text-[9px] font-bold">
                اطلب الآن
              </span>
            </div>
          </div>

          <!-- Categories -->
          <div>
            <p class="text-[11px] font-bold text-zinc-800 mb-1.5">
              الفئات
            </p>
            <div class="grid grid-cols-3 gap-1.5 text-center">
              <div class="rounded-lg bg-emerald-50/80 border border-emerald-100 py-1.5 px-1">
                <div class="mx-auto mb-0.5 size-6 rounded-full bg-[#04905F]/15 flex items-center justify-center text-[11px]">
                  🐑
                </div>
                <p class="text-[9px] font-semibold text-zinc-700">
                  المواشي
                </p>
              </div>
              <div class="rounded-lg bg-emerald-50/80 border border-emerald-100 py-1.5 px-1">
                <div class="mx-auto mb-0.5 size-6 rounded-full bg-[#04905F]/15 flex items-center justify-center text-[11px]">
                  🛋️
                </div>
                <p class="text-[9px] font-semibold text-zinc-700">
                  الأثاث
                </p>
              </div>
              <div class="rounded-lg bg-emerald-50/80 border border-emerald-100 py-1.5 px-1">
                <div class="mx-auto mb-0.5 size-6 rounded-full bg-[#04905F]/15 flex items-center justify-center text-[11px]">
                  🌾
                </div>
                <p class="text-[9px] font-semibold text-zinc-700">
                  الأعلاف
                </p>
              </div>
            </div>
          </div>

          <!-- Best Sellers -->
          <div>
            <div class="flex items-center justify-between mb-1.5">
              <p class="text-[11px] font-bold text-zinc-800">
                الأكثر مبيعاً
              </p>
              <span class="text-[9px] text-[#04905F] font-semibold">عرض الكل</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div
                v-for="n in 2"
                :key="n"
                class="rounded-xl bg-white p-1.5 shadow-sm border border-zinc-100"
              >
                <div class="relative h-16 overflow-hidden rounded-lg bg-zinc-50 mb-1">
                  <img
                    src="/images/mockups/sofa.jpg"
                    alt="منتج"
                    class="h-full w-full object-cover"
                  >
                </div>
                <div class="flex items-center justify-between text-[9px]">
                  <span class="font-bold text-zinc-800 truncate">كنب جلد فاخر</span>
                  <span class="font-bold text-[#04905F] shrink-0">200 ر.س</span>
                </div>
                <div class="flex items-center justify-between mt-1 text-[8px] text-zinc-500">
                  <span>أحمد علي</span>
                  <span class="flex items-center gap-0.5 text-amber-500 font-bold">
                    4.8 <Star class="size-2 fill-amber-400 text-amber-400" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- SCREEN 2: PRODUCT DETAILS -->
      <template v-else-if="screen === 'details'">
        <div class="relative h-36 w-full shrink-0">
          <img
            src="/images/mockups/livestock.jpg"
            alt="مواشي"
            class="h-full w-full object-cover"
          >
          <div class="absolute top-2 inset-x-3 flex items-center justify-between">
            <span class="size-7 rounded-full bg-white/90 text-zinc-800 flex items-center justify-center shadow">
              <ChevronLeft class="size-4 rotate-180" />
            </span>
            <span class="size-7 rounded-full bg-white/90 text-[#04905F] flex items-center justify-center shadow">
              <Heart class="size-3.5" />
            </span>
          </div>
        </div>

        <div class="flex-1 -mt-3 rounded-t-2xl bg-white px-3.5 pt-3 pb-2.5 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-[13px] font-bold text-zinc-900">مواشي</span>
              <span class="text-[13px] font-extrabold text-[#04905F]">1500 ر.س</span>
            </div>

            <div>
              <p class="text-[10px] font-bold text-zinc-800 mb-0.5">
                التفاصيل
              </p>
              <p class="text-[8.5px] leading-relaxed text-zinc-500 line-clamp-2">
                مواشي عالية الجودة، صحة ممتازة وتغذية طبيعية، متوفرة للشحن السريع والتوصيل المضمون.
              </p>
            </div>

            <div class="flex items-center justify-between rounded-xl bg-emerald-50/70 border border-emerald-100 p-2">
              <div class="flex items-center gap-2">
                <div class="size-7 rounded-full bg-[#04905F] text-white flex items-center justify-center text-[10px] font-bold">
                  أ
                </div>
                <div>
                  <p class="text-[9.5px] font-bold text-zinc-800 flex items-center gap-1">
                    أحمد علي
                    <ShieldCheck class="size-3 text-[#04905F]" />
                  </p>
                  <p class="text-[8px] text-amber-500 font-bold flex items-center gap-0.5">
                    4.9 <Star class="size-2 fill-amber-400 text-amber-400" />
                  </p>
                </div>
              </div>
              <span class="text-[8px] font-bold text-[#04905F] bg-white px-2 py-0.5 rounded-full border border-emerald-200">
                بائع موثوق
              </span>
            </div>

            <div>
              <p class="text-[10px] font-bold text-zinc-800 mb-1">
                منتجات مشابهة
              </p>
              <div class="grid grid-cols-2 gap-1.5">
                <div
                  v-for="n in 2"
                  :key="n"
                  class="rounded-lg border border-zinc-100 p-1 bg-slate-50"
                >
                  <img
                    src="/images/mockups/sofa.jpg"
                    alt="مشابه"
                    class="h-10 w-full object-cover rounded"
                  >
                  <div class="flex justify-between text-[8px] mt-1 font-bold">
                    <span>منتج مميز</span>
                    <span class="text-[#04905F]">200 ر.س</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-2 border-t border-zinc-100">
            <div class="flex items-center gap-2 rounded-lg border border-zinc-200 px-2 py-1 text-[10px] font-bold">
              <span>+</span>
              <span>1</span>
              <span>-</span>
            </div>
            <div class="flex-1 rounded-lg bg-[#04905F] py-1.5 text-center text-[10px] font-bold text-white shadow-sm">
              اطلب الآن
            </div>
          </div>
        </div>
      </template>

      <!-- SCREEN 3: SEARCH -->
      <template v-else-if="screen === 'search'">
        <div class="bg-[#04905F] px-3.5 py-2.5 text-white flex items-center justify-between">
          <span class="size-6 rounded-full bg-white/15 flex items-center justify-center">
            <ChevronLeft class="size-3.5 rotate-180" />
          </span>
          <span class="text-[12px] font-bold">مواشي</span>
          <span class="size-6" />
        </div>

        <div class="flex-1 overflow-hidden px-3 py-2.5 space-y-2.5">
          <div class="flex items-center gap-1.5">
            <div class="flex-1 flex items-center gap-1.5 rounded-lg bg-white border border-zinc-200 px-2.5 py-1.5 text-zinc-400">
              <Search class="size-3 text-zinc-400" />
              <span class="text-[9.5px]">ابحث هنا...</span>
            </div>
            <div class="size-7 rounded-lg bg-[#04905F] text-white flex items-center justify-center shrink-0">
              <SlidersHorizontal class="size-3.5" />
            </div>
          </div>

          <div class="flex items-center gap-1.5 text-[9px] font-semibold">
            <span class="rounded-full bg-[#04905F] text-white px-2.5 py-0.5">أغنام</span>
            <span class="rounded-full bg-white border border-zinc-200 text-zinc-600 px-2.5 py-0.5">ماعز</span>
            <span class="rounded-full bg-white border border-zinc-200 text-zinc-600 px-2.5 py-0.5">إبل</span>
            <span class="rounded-full bg-white border border-zinc-200 text-zinc-600 px-2.5 py-0.5">أخرى</span>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <div
              v-for="n in 4"
              :key="n"
              class="rounded-xl bg-white p-1.5 shadow-sm border border-zinc-100"
            >
              <div class="relative h-14 overflow-hidden rounded-lg bg-zinc-50 mb-1">
                <img
                  src="/images/mockups/sofa.jpg"
                  alt="منتج"
                  class="h-full w-full object-cover"
                >
              </div>
              <div class="flex items-center justify-between text-[8.5px]">
                <span class="font-bold text-zinc-800">اسم المنتج</span>
                <span class="font-bold text-[#04905F]">200 ر.س</span>
              </div>
              <div class="flex items-center justify-between mt-1 text-[8px] text-zinc-500">
                <span>أحمد علي</span>
                <span class="text-amber-500 font-bold">★ 4.5</span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- SCREEN 4: FILTER -->
      <template v-else-if="screen === 'filter'">
        <div class="bg-[#04905F] px-3.5 py-2.5 text-white flex items-center justify-between">
          <span class="size-6 rounded-full bg-white/15 flex items-center justify-center">
            <ChevronLeft class="size-3.5 rotate-180" />
          </span>
          <span class="text-[12px] font-bold">فلتر</span>
          <span class="size-6" />
        </div>

        <div class="flex-1 px-3.5 py-3 flex flex-col justify-between bg-white">
          <div class="space-y-3.5">
            <div>
              <p class="text-[10px] font-bold text-zinc-700 mb-1">
                الفئة
              </p>
              <div class="flex items-center justify-between rounded-lg border border-zinc-200 px-2.5 py-1.5 text-[10px] text-zinc-600">
                <span>المواشي</span>
                <ChevronDown class="size-3.5 text-zinc-400" />
              </div>
            </div>

            <div>
              <p class="text-[10px] font-bold text-zinc-700 mb-1.5">
                تقييم البائع
              </p>
              <div class="space-y-1.5">
                <div
                  v-for="stars in [5, 4, 3, 2]"
                  :key="stars"
                  class="flex items-center justify-between text-[9px]"
                >
                  <div class="flex items-center gap-0.5">
                    <Star
                      v-for="s in 5"
                      :key="s"
                      class="size-3"
                      :class="s <= stars ? 'fill-amber-400 text-amber-400' : 'text-zinc-200 fill-zinc-200'"
                    />
                  </div>
                  <div
                    class="size-3.5 rounded-full border flex items-center justify-center"
                    :class="stars === 5 ? 'border-[#04905F]' : 'border-zinc-300'"
                  >
                    <div
                      v-if="stars === 5"
                      class="size-2 rounded-full bg-[#04905F]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p class="text-[10px] font-bold text-zinc-700 mb-2">
                السعر
              </p>
              <div class="relative h-1.5 rounded-full bg-zinc-200">
                <div class="absolute inset-y-0 start-4 end-5 rounded-full bg-[#04905F]" />
                <span class="absolute -top-1 start-3 size-3.5 rounded-full bg-[#04905F] border-2 border-white shadow" />
                <span class="absolute -top-1 end-4 size-3.5 rounded-full bg-[#04905F] border-2 border-white shadow" />
              </div>
              <div class="flex justify-between text-[8.5px] font-bold text-zinc-500 mt-2">
                <span>100 ر.س</span>
                <span>10,000 ر.س</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-3 border-t border-zinc-100">
            <div class="rounded-lg bg-[#04905F] py-1.5 text-center text-[10px] font-bold text-white">
              تطبيق الفلتر
            </div>
            <div class="rounded-lg bg-zinc-100 py-1.5 text-center text-[10px] font-bold text-zinc-600">
              تخطي
            </div>
          </div>
        </div>
      </template>

      <!-- SCREEN 5: FAVORITES -->
      <template v-else>
        <div class="bg-[#04905F] px-3.5 py-2.5 text-white flex items-center justify-between">
          <span class="size-6 rounded-full bg-white/15 flex items-center justify-center">
            <ChevronLeft class="size-3.5 rotate-180" />
          </span>
          <span class="text-[12px] font-bold">المفضلة</span>
          <span class="size-6" />
        </div>

        <div class="flex-1 overflow-hidden px-3 py-2.5">
          <div class="grid grid-cols-2 gap-2">
            <div
              v-for="n in 4"
              :key="n"
              class="rounded-xl bg-white p-1.5 shadow-sm border border-zinc-100"
            >
              <div class="relative h-16 overflow-hidden rounded-lg bg-zinc-50 mb-1">
                <img
                  src="/images/mockups/sofa.jpg"
                  alt="مفضلة"
                  class="h-full w-full object-cover"
                >
              </div>
              <div class="flex items-center justify-between text-[8.5px]">
                <span class="font-bold text-zinc-800">اسم المنتج</span>
                <span class="font-bold text-[#04905F]">200 ر.س</span>
              </div>
              <div class="flex items-center justify-between mt-1 text-[8px] text-zinc-500">
                <span>أحمد علي</span>
                <span class="text-amber-500 font-bold">★ 4.8</span>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Bottom Navigation Bar (shown on home/search/favorites) -->
      <div
        v-if="screen === 'home' || screen === 'search' || screen === 'favorites'"
        class="border-t border-zinc-200 bg-white px-2 py-1.5 grid grid-cols-5 text-center text-[7.5px] font-semibold text-zinc-400"
      >
        <div :class="screen === 'home' ? 'text-[#04905F]' : ''">
          <Home class="size-3.5 mx-auto mb-0.5" />
          <span>الرئيسية</span>
        </div>
        <div>
          <LayoutGrid class="size-3.5 mx-auto mb-0.5" />
          <span>الفئات</span>
        </div>
        <div>
          <ShoppingBag class="size-3.5 mx-auto mb-0.5" />
          <span>طلباتي</span>
        </div>
        <div :class="screen === 'favorites' ? 'text-[#04905F]' : ''">
          <Heart class="size-3.5 mx-auto mb-0.5" />
          <span>المفضلة</span>
        </div>
        <div>
          <User class="size-3.5 mx-auto mb-0.5" />
          <span>الحساب</span>
        </div>
      </div>

      <!-- Home Indicator -->
      <div class="bg-white py-1 flex justify-center">
        <div class="h-1 w-20 rounded-full bg-zinc-900/20" />
      </div>
    </div>
  </div>
</template>
