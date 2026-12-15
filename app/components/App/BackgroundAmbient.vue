<template>
  <div
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <!-- Subtle dot grid texture -->
    <div
      class="absolute inset-0 opacity-[0.035]"
      style="background-image: radial-gradient(#04905F 1.25px, transparent 1.25px); background-size: 28px 28px;"
    />

    <!-- Soft drifting emerald orb (top-start) -->
    <div class="absolute -top-32 -start-32 size-[420px] rounded-full bg-primary/10 blur-3xl animate-ambient-slow" />

    <!-- Soft drifting amber orb (mid-end) -->
    <div class="absolute top-[38%] -end-40 size-[380px] rounded-full bg-secondary/10 blur-3xl animate-ambient-reverse" />

    <!-- Soft drifting emerald orb (bottom-start) -->
    <div class="absolute -bottom-36 start-1/4 size-[440px] rounded-full bg-primary/10 blur-3xl animate-ambient-slow" />
  </div>
</template>
