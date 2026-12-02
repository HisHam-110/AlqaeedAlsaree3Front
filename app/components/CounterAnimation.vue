<script setup lang="ts">
const props = defineProps<{
  number: number
}>()

const DURATION = 2000

const displayNumber = ref(0)
let frame = 0

onMounted(() => {
  const startedAt = performance.now()

  // Counts up over the same time whatever the size of the number.
  const step = (now: number) => {
    const progress = Math.min((now - startedAt) / DURATION, 1)
    displayNumber.value = Math.round(props.number * progress)

    if (progress < 1) {
      frame = requestAnimationFrame(step)
    }
  }

  frame = requestAnimationFrame(step)
})

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span>{{ displayNumber }}+</span>
</template>
