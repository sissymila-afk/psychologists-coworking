<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  startHour?: number
  count?: number
  slotMinutes?: number
  breakMinutes?: number
  pricePerHour: number
  modelValue: string[] // times in HH:mm
  disabled?: string[]
}>(), {
  startHour: 9,
  count: 9,
  slotMinutes: 80,
  breakMinutes: 10,
  disabled: () => [],
})

const emit = defineEmits<{ 'update:modelValue': [string[]] }>()

function toggle(t: string){
  const set = new Set(props.modelValue)
  if(set.has(t)) set.delete(t); else set.add(t)
  emit('update:modelValue', Array.from(set).sort())
}

function fmt(n:number){ return (n<10? '0'+n : ''+n) }
const slots = computed(()=>{
  const res: string[] = []
  const start = props.startHour*60
  const step = props.slotMinutes + props.breakMinutes
  for(let i=0;i<props.count;i++){
    const minutes = start + i*step
    const hh = Math.floor(minutes/60)
    const mm = minutes%60
    res.push(`${fmt(hh)}:${fmt(mm)}`)
  }
  return res
})

const groups = computed(()=>{
  return {
    morning: slots.value.filter(t=> Number(t.slice(0,2)) < 12),
    day: slots.value.filter(t=> Number(t.slice(0,2)) >= 12 && Number(t.slice(0,2)) < 17),
    evening: slots.value.filter(t=> Number(t.slice(0,2)) >= 17),
  }
})

const totalHours = computed(()=> props.modelValue.length * (props.slotMinutes/60))
const totalPrice = computed(()=> Math.round(totalHours.value * props.pricePerHour))

</script>

<template>
  <div class="rounded-2xl border border-white/5 bg-tg-elev p-4 animate-pop">
    <div class="mb-3 flex items-center justify-between">
      <h4 class="text-base font-semibold text-white">Выберите время</h4>
      <div class="text-xs text-tg-muted">Слот {{ props.slotMinutes }} мин + перерыв {{ props.breakMinutes }} мин</div>
    </div>

    <div class="grid gap-3">
      <div>
        <div class="mb-1 text-xs font-medium uppercase tracking-wide text-tg-muted">Утро</div>
        <div class="grid grid-cols-3 gap-1.5">
          <button
            v-for="t in groups.morning"
            :key="t"
            :disabled="props.disabled?.includes(t)"
            @click="!props.disabled?.includes(t) && toggle(t)"
            class="rounded-xl px-3 py-3 text-center text-base transition active:scale-95"
            :class="[
              props.modelValue.includes(t) ? 'bg-tg-accent text-white font-semibold shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7',
              props.disabled?.includes(t) ? 'opacity-40 line-through cursor-not-allowed' : ''
            ]"
          >
            {{ t }}
          </button>
        </div>
      </div>

      <div>
        <div class="mb-1 text-xs font-medium uppercase tracking-wide text-tg-muted">День</div>
        <div class="grid grid-cols-3 gap-1.5">
          <button
            v-for="t in groups.day"
            :key="t"
            :disabled="props.disabled?.includes(t)"
            @click="!props.disabled?.includes(t) && toggle(t)"
            class="rounded-xl px-3 py-3 text-center text-base transition active:scale-95"
            :class="[
              props.modelValue.includes(t) ? 'bg-tg-accent text-white font-semibold shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7',
              props.disabled?.includes(t) ? 'opacity-40 line-through cursor-not-allowed' : ''
            ]"
          >
            {{ t }}
          </button>
        </div>
      </div>

      <div>
        <div class="mb-1 text-xs font-medium uppercase tracking-wide text-tg-muted">Вечер</div>
        <div class="grid grid-cols-3 gap-1.5">
          <button
            v-for="t in groups.evening"
            :key="t"
            :disabled="props.disabled?.includes(t)"
            @click="!props.disabled?.includes(t) && toggle(t)"
            class="rounded-xl px-3 py-3 text-center text-base transition active:scale-95"
            :class="[
              props.modelValue.includes(t) ? 'bg-tg-accent text-white font-semibold shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7',
              props.disabled?.includes(t) ? 'opacity-40 line-through cursor-not-allowed' : ''
            ]"
          >
            {{ t }}
          </button>
        </div>
      </div>
    </div>

    <div class="mt-4 flex items-center justify-between rounded-xl bg-white/5 p-3">
      <div class="text-sm text-tg-muted">Итого: <span class="font-medium text-white">{{ totalHours.toFixed(2) }} ч</span></div>
      <div class="text-base font-semibold text-white">{{ totalPrice }} ₽</div>
    </div>
  </div>
</template>

<style scoped></style>
