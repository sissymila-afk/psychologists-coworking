<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import Calendar from '@/components/Calendar.vue'
import TimeSlots from '@/components/TimeSlots.vue'

interface Room {
  id: string
  name: string
  capacity: number
  pricePerHour: number
  images: string[]
  amenities: string[]
}
interface Booking { id: string; roomId: string; dateISO: string; slots: string[]; totalPrice: number }

const props = defineProps<{ room: Room; bookings?: Booking[] }>()
const emit = defineEmits<{ close: []; confirm: [{ id: string; roomId: string; dateISO: string; slots: string[]; totalPrice: number }] }>()

const date = ref<Date>(new Date())
date.value.setHours(0,0,0,0)
watch(() => props.room, () => {
  const d = new Date(); d.setHours(0,0,0,0); date.value = d
})

const selectedSlots = ref<string[]>([])

const disabledSlots = computed(()=>{
  const ds: string[] = []
  const d = new Date(date.value).toISOString().slice(0,10)
  for(const b of (props.bookings||[])){
    if(b.roomId===props.room.id && b.dateISO.slice(0,10)===d){
      for(const s of b.slots) ds.push(s)
    }
  }
  return Array.from(new Set(ds)).sort()
})

const addonsOptions = [
  { key: 'parking', name: 'Парковка', price: 200 },
  { key: 'microphone', name: 'Микрофон', price: 150 },
  { key: 'projector', name: 'Проектор', price: 300 },
]
const addons = ref<string[]>([])
const addonsTotal = computed(()=> addonsOptions.filter(a=> addons.value.includes(a.key)).reduce((sum,a)=> sum + a.price, 0))
function toggleAddon(k: string){ const set = new Set(addons.value); set.has(k)? set.delete(k): set.add(k); addons.value = Array.from(set) }

function overlaps(a: string[], b: string[]){ return a.some(x => b.includes(x)) }
function confirm(){
  const dateStr = new Date(date.value).toISOString()
  const conflict = (props.bookings||[]).some(b => b.roomId===props.room.id && b.dateISO.slice(0,10)===dateStr.slice(0,10) && overlaps(b.slots, selectedSlots.value))
  if(conflict){
    alert('Выбранные слоты заняты. Пожалуйста, выберите другие слоты.')
    return
  }
  const totalHours = selectedSlots.value.length * (80/60)
  const basePrice = Math.round(totalHours * props.room.pricePerHour)
  const totalPrice = basePrice + addonsTotal.value
  const payload = { id: 'b'+Math.random().toString(36).slice(2,9), roomId: props.room.id, dateISO: dateStr, slots: selectedSlots.value, totalPrice, addons: Array.from(addons.value) }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tg = (window as any)?.Telegram?.WebApp
  if (tg?.HapticFeedback?.impactOccurred) tg.HapticFeedback.impactOccurred('medium')
  if (tg?.MainButton) {
    tg.MainButton.text = 'Бронирование отправлено'
    tg.MainButton.show()
  }
  emit('confirm', payload)
  emit('close')
}
</script>

<template>
  <div class="fixed inset-0 z-30">
    <div class="absolute inset-0 bg-black/50" @click="emit('close')"></div>

    <div class="safe-bottom absolute inset-x-0 bottom-0 mx-auto w-full max-w-md animate-slide-up rounded-t-2xl border-t border-white/10 bg-tg-bg p-4 shadow-2xl max-h-[calc(100dvh-env(safe-area-inset-top))] overflow-y-auto no-scrollbar">
      <div class="mx-auto h-1.5 w-12 rounded-full bg-white/15"></div>

      <div class="mt-2 flex items-start gap-3">
        <img :src="props.room.images[0]" class="h-14 w-14 rounded-lg object-cover" alt="room" />
        <div class="min-w-0">
          <div class="truncate text-base font-semibold text-white">{{ props.room.name }}</div>
          <div class="text-xs text-tg-muted">{{ props.room.capacity }} мест • {{ props.room.pricePerHour }} ₽/час</div>
        </div>
        <button @click="emit('close')" class="ml-auto rounded-lg p-2 text-tg-text/70 hover:bg-white/5">
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="mt-4 grid gap-4">
        <Calendar v-model="date" />
        <TimeSlots v-model="selectedSlots" :price-per-hour="props.room.pricePerHour" :start-hour="9" :count="9" :slot-minutes="80" :break-minutes="10" :disabled="disabledSlots" />
      </div>

      <div class="mt-4 grid gap-3">
        <div class="rounded-2xl border border-white/5 bg-tg-elev p-3">
          <div class="mb-2 text-base font-semibold text-white">Дополнительные услуги</div>
          <div class="flex flex-wrap gap-2">
            <button v-for="a in addonsOptions" :key="a.key" @click="toggleAddon(a.key)" class="rounded-xl px-3 py-2 text-base active:scale-95" :class="addons.includes(a.key) ? 'bg-tg-accent text-white shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7'">
              {{ a.name }} · {{ a.price }} ₽
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between rounded-xl bg-white/5 p-3 text-base">
          <div class="text-tg-muted">Доп. услуги</div>
          <div class="font-semibold text-white">+{{ addonsTotal }} ₽</div>
        </div>
      </div>

      <div class="mt-4 grid grid-cols-[1fr_auto] items-center gap-2">
        <button @click="emit('close')" class="rounded-xl bg-white/5 px-4 py-3 text-base font-medium text-tg-text hover:bg-white/7">Отмена</button>
        <button :disabled="!selectedSlots.length" @click="confirm" class="rounded-xl bg-tg-accent px-5 py-3 text-base font-semibold text-white disabled:opacity-50">Подтвердить</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.safe-bottom{ padding-bottom: max(0.5rem, env(safe-area-inset-bottom)); }
</style>
