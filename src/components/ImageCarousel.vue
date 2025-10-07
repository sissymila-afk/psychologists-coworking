<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{ images: string[] }>()
const idx = ref(0)
function next(){ idx.value = (idx.value + 1) % props.images.length }
function prev(){ idx.value = (idx.value - 1 + props.images.length) % props.images.length }
</script>

<template>
  <div class="relative overflow-hidden rounded-xl">
    <div class="aspect-[16/10] w-full">
      <img :src="props.images[idx]" class="h-full w-full object-cover" alt="room image" />
    </div>
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-black/0"></div>
    <div class="absolute inset-x-0 bottom-2 flex items-center justify-center gap-1">
      <span
        v-for="(i, iidx) in props.images"
        :key="iidx"
        class="h-1.5 w-1.5 rounded-full"
        :class="iidx===idx ? 'bg-white' : 'bg-white/40'"
      />
    </div>
    <button v-if="props.images.length>1" @click.stop="prev" class="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white">
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
    </button>
    <button v-if="props.images.length>1" @click.stop="next" class="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white">
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
    </button>
  </div>
</template>

<style scoped></style>
