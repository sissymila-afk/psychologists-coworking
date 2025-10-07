<script setup lang="ts">
import { computed } from 'vue'

interface Room { id: string; name: string; images: string[] }
interface Booking { id: string; roomId: string; dateISO: string; slots: string[]; totalPrice: number }

const props = defineProps<{ rooms: Room[]; bookings: Booking[] }>()

const now = new Date()
const actual = computed(()=> props.bookings
  .filter(b => new Date(b.dateISO).getTime() + 24*60*60*1000 >= now.getTime())
  .sort((a,b)=> new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime())
)

function fmtDate(iso: string){ return new Date(iso).toLocaleDateString('ru-RU', { day:'2-digit', month:'long', year:'numeric' }) }
function roomName(id: string){ return props.rooms.find(r=>r.id===id)?.name || 'Кабинет' }
function roomImg(id: string){ return props.rooms.find(r=>r.id===id)?.images[0] || '' }
</script>

<template>
  <div class="mx-auto max-w-md px-4 pb-24 pt-3 safe-bottom">
    <div v-if="!actual.length" class="rounded-2xl border border-white/5 bg-tg-elev p-5 text-center text-tg-muted">Пока нет актуальных бронирований</div>

    <div v-else class="grid gap-3">
      <article v-for="b in actual" :key="b.id" class="rounded-2xl border border-white/5 bg-tg-elev p-3">
        <div class="flex items-center gap-3">
          <img :src="roomImg(b.roomId)" class="h-12 w-12 rounded-lg object-cover" alt="room" />
          <div class="min-w-0">
            <div class="truncate text-sm font-semibold text-white">{{ roomName(b.roomId) }}</div>
            <div class="text-xs text-tg-muted">{{ fmtDate(b.dateISO) }} • {{ b.slots.join(', ') }}</div>
          </div>
          <div class="ml-auto text-sm font-semibold text-white">{{ b.totalPrice }} ₽</div>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped></style>
