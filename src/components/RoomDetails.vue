<script setup lang="ts">
import ImageCarousel from '@/components/ImageCarousel.vue'

interface Room {
  id: string
  name: string
  capacity: number
  pricePerHour: number
  images: string[]
  amenities: string[]
  description: string
}

const props = defineProps<{ room: Room }>()
const emit = defineEmits<{ close: []; book: [Room] }>()
</script>

<template>
  <div class="fixed inset-0 z-40">
    <div class="absolute inset-0 bg-black/60 animate-fade" @click="emit('close')"></div>
    <div class="safe-bottom absolute inset-0 mx-auto w-full max-w-md overflow-hidden rounded-t-2xl bg-tg-bg animate-slide-up">
      <header class="safe-top sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-tg-elev/80 px-4 py-3 backdrop-blur">
        <button @click="emit('close')" class="rounded-lg p-2 text-tg-text/70 hover:bg-white/5">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <div class="text-sm font-semibold text-white">{{ props.room.name }}</div>
        <div class="w-9"></div>
      </header>

      <div class="grid gap-3 px-4 pb-24 pt-3">
        <ImageCarousel :images="props.room.images" />
        <div class="rounded-2xl border border-white/5 bg-tg-elev p-3">
          <div class="text-sm text-tg-text">{{ props.room.description }}</div>
          <div class="mt-2 text-xs text-tg-muted">До {{ props.room.capacity }} мест • {{ props.room.pricePerHour }} ₽/час</div>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <span v-for="a in props.room.amenities" :key="a" class="rounded-full bg-white/5 px-2 py-1 text-xs text-tg-text/80 ring-1 ring-white/10">{{ a }}</span>
          </div>
        </div>
      </div>

      <div class="safe-bottom fixed inset-x-0 bottom-0 mx-auto w-full max-w-md border-t border-white/10 bg-tg-bg/95 p-3 backdrop-blur">
        <div class="grid grid-cols-[1fr_auto] items-center gap-2">
          <button @click="emit('close')" class="rounded-xl bg-white/5 px-4 py-3 text-sm font-medium text-tg-text hover:bg-white/7">Закрыть</button>
          <button @click="emit('book', props.room)" class="rounded-xl bg-tg-accent px-5 py-3 text-sm font-semibold text-white">Забронировать</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
