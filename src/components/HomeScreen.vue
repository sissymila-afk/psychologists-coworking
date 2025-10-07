<script setup lang="ts">
import { computed } from 'vue'

interface Room { id: string; name: string; images: string[] }
interface Booking { id: string; roomId: string; dateISO: string; slots: string[]; totalPrice: number }

const props = defineProps<{ rooms: Room[]; bookings: Booking[]; promos: { id:string; title:string; text:string }[]; news: { id:string; title:string; date:string }[] }>()

function roomName(id: string){ return props.rooms.find(r=>r.id===id)?.name || 'Кабинет' }
function roomImg(id: string){ return props.rooms.find(r=>r.id===id)?.images[0] || '' }
const nearest = computed(()=> props.bookings
  .slice()
  .sort((a,b)=> new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime())[0] )
</script>

<template>
  <div class="mx-auto max-w-md px-4 pt-4 safe-bottom animate-fade">
    <section class="grid gap-2">
      <h3 class="text-lg font-semibold text-white">Ближайшая бронь</h3>
      <div v-if="nearest" class="rounded-2xl border border-white/5 bg-tg-elev p-4 animate-pop">
        <div class="flex items-center gap-3">
          <img :src="roomImg(nearest.roomId)" class="h-12 w-12 rounded-lg object-cover" alt="room" />
          <div class="min-w-0">
            <div class="truncate text-sm font-semibold text-white">{{ roomName(nearest.roomId) }}</div>
            <div class="text-xs text-tg-muted">{{ new Date(nearest.dateISO).toLocaleDateString('ru-RU', { day:'2-digit', month:'long' }) }} • {{ nearest.slots.join(', ') }}</div>
          </div>
          <div class="ml-auto text-sm font-semibold text-white">{{ nearest.totalPrice }} ₽</div>
        </div>
      </div>
      <div v-else class="rounded-2xl border border-white/5 bg-tg-elev p-5 text-center text-base text-tg-muted animate-pop">Нет предстоящих бронирований</div>
    </section>

    <section class="mt-4 grid gap-2">
      <h3 class="text-lg font-semibold text-white">Акции</h3>
      <article v-for="p in props.promos" :key="p.id" class="rounded-2xl border border-white/5 bg-gradient-to-r from-tg-elev to-white/5 p-5 animate-slide-up">
        <div class="text-white">{{ p.title }}</div>
        <div class="text-sm text-tg-muted">{{ p.text }}</div>
      </article>
    </section>

    <section class="mt-4 grid gap-2">
      <h3 class="text-lg font-semibold text-white">Новости</h3>
      <article v-for="n in props.news" :key="n.id" class="rounded-2xl border border-white/5 bg-tg-elev p-4 animate-slide-up">
        <div class="text-white">{{ n.title }}</div>
        <div class="text-xs text-tg-muted">{{ n.date }}</div>
      </article>
    </section>
  </div>
</template>

<style scoped></style>
