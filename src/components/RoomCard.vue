<script setup lang="ts">
import ImageCarousel from '@/components/ImageCarousel.vue'

interface Room {
  id: string
  name: string
  capacity: number
  pricePerHour: number
  images: string[]
  amenities: string[]
}

const props = defineProps<{ room: Room }>()
const emit = defineEmits<{ book: [Room]; details: [Room] }>()
</script>

<template>
  <article class="rounded-2xl border border-white/5 bg-tg-elev p-4 shadow-sm animate-slide-up">
    <ImageCarousel :images="props.room.images" />
    <div class="mt-3 flex items-start justify-between gap-2">
      <div>
        <h3 class="text-lg font-semibold text-white">{{ props.room.name }}</h3>
        <p class="mt-0.5 text-sm text-tg-muted">До {{ props.room.capacity }} мест</p>
      </div>
      <div class="text-right">
        <div class="text-base font-semibold text-white">{{ props.room.pricePerHour }} ₽/час</div>
      </div>
    </div>

    <div class="mt-2 flex flex-wrap gap-2">
      <span
        v-for="a in props.room.amenities"
        :key="a"
        class="rounded-full bg-white/5 px-3 py-1.5 text-sm text-tg-text/80 ring-1 ring-white/10"
      >{{ a }}</span>
    </div>

    <div class="mt-3 flex items-center justify-between">
      <button
        class="rounded-xl bg-white/5 px-5 py-2.5 text-base font-medium text-tg-text hover:bg-white/7 active:scale-95"
        @click="emit('details', props.room)"
      >Подробнее</button>
      <button
        class="rounded-xl bg-tg-accent px-5 py-2.5 text-base font-semibold text-white shadow shadow-tg-accent/25 active:translate-y-px"
        @click="emit('book', props.room)"
      >Забронировать</button>
    </div>
  </article>
</template>

<style scoped></style>
