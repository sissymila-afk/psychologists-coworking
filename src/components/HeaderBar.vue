<script setup lang="ts">
interface Props { title: string }
const props = defineProps<Props>()
</script>

<template>
  <header
    class="safe-top sticky top-0 z-20 mx-auto w-full max-w-md border-b border-white/5 bg-tg-elev/70 backdrop-blur supports-[backdrop-filter]:bg-tg-elev/70"
  >
    <div class="px-5 py-4 animate-fade">
      <h1 class="text-center text-lg font-semibold text-tg-text">{{ props.title }}</h1>
    </div>
  </header>
</template>

<style scoped></style>
