<script setup lang="ts">
defineProps<{
  title: string
  content: string
  description: string
}>()
</script>

<template>
  <section
    class="container py-12"
  >
    <!-- Header Section -->
    <div
      class="bg-[##E6F4EF] rounded-[40px] px-2 py-24 md:py-[133px] h-[300px] flex items-center justify-center"
    >
      <h2
        class="text-4xl lg:text-5xl font-bold text-primary text-center"
      >
        {{ title }}
      </h2>
    </div>

    <!-- Content Section -->
    <div class="mt-12 mb-36 flex flex-col items-start ">
      <div
        class="flex items-center gap-4"
      >
        <div
          class="bg-primary rounded-full w-5 h-5"
        />
        <h3
          class="text-2xl lg:text-3xl"
        >
          {{ content }}
        </h3>
      </div>
      <div class="container mt-10 text-muted-foreground text-lg">
         <div v-html="description" />
      </div>
    </div>
  </section>
</template>
