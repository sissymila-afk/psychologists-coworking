<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{ modelValue: Date }>()
const emit = defineEmits<{ 'update:modelValue': [Date] }>()

const view = ref(new Date(props.modelValue))
watch(() => props.modelValue, (d)=>{ view.value = new Date(d) })

const year = computed(()=> view.value.getFullYear())
const month = computed(()=> view.value.getMonth())

function startOfMonth(d: Date){ return new Date(d.getFullYear(), d.getMonth(), 1) }
function endOfMonth(d: Date){ return new Date(d.getFullYear(), d.getMonth()+1, 0) }
function addMonths(d: Date, n: number){ return new Date(d.getFullYear(), d.getMonth()+n, 1) }

const days = computed(()=>{
  const start = startOfMonth(view.value)
  const end = endOfMonth(view.value)
  const startWeekday = (start.getDay()+6)%7 // Monday=0
  const total = startWeekday + end.getDate()
  const rows = Math.ceil(total/7)
  const arr: { date: Date | null }[] = []
  for(let i=0;i<rows*7;i++){
    const dayNum = i - startWeekday + 1
    if(dayNum>=1 && dayNum<=end.getDate()){
      arr.push({ date: new Date(view.value.getFullYear(), view.value.getMonth(), dayNum) })
    } else arr.push({ date: null })
  }
  return arr
})

function select(d: Date){ emit('update:modelValue', d) }
function isSameDate(a: Date, b: Date){ return a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate() }
function isPast(d: Date){ const t = new Date(); t.setHours(0,0,0,0); return d < t }
</script>

<template>
  <div class="rounded-2xl border border-white/5 bg-tg-elev p-4 animate-slide-up">
    <div class="flex items-center justify-between">
      <button class="rounded-lg p-2 text-tg-text/70 hover:bg-white/5" @click="view = addMonths(view, -1)">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div class="text-base font-semibold text-white">
        {{ new Date(year, month, 1).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }) }}
      </div>
      <button class="rounded-lg p-2 text-tg-text/70 hover:bg-white/5" @click="view = addMonths(view, 1)">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>
      </button>
    </div>

    <div class="mt-2 grid grid-cols-7 gap-1 text-center text-[12px] uppercase text-tg-muted">
      <div v-for="d in ['пн','вт','ср','чт','пт','сб','вс']" :key="d">{{ d }}</div>
    </div>

    <div class="mt-1 grid grid-cols-7 gap-1">
      <button
        v-for="(cell, i) in days"
        :key="i"
        :disabled="!cell.date || isPast(cell.date)"
        @click="cell.date && select(cell.date)"
        class="aspect-square rounded-lg text-base"
        :class="[
          !cell.date ? 'opacity-0 pointer-events-none' : '',
          cell.date && isPast(cell.date) ? 'text-tg-muted/40' : 'text-tg-text',
          cell.date && isSameDate(cell.date, props.modelValue) ? 'bg-tg-accent text-white font-semibold' : 'hover:bg-white/5',
        ]"
      >
        <span v-if="cell.date">{{ cell.date.getDate() }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped></style>
