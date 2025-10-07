<script setup lang="ts">
const props = withDefaults(defineProps<{
  amenityOptions: string[]
  modelValue?: { amenities: string[]; minCapacity: number; allSpaces: boolean; dateISO: string | null; slots: string[] }
}>(), {
  modelValue: () => ({ amenities: [], minCapacity: 1, allSpaces: false, dateISO: null, slots: [] })
})

const emit = defineEmits<{ 'update:modelValue': [{ amenities: string[]; minCapacity: number; allSpaces: boolean; dateISO: string | null; slots: string[] }] }>()

function toggleAmenity(a: string){
  const set = new Set(props.modelValue.amenities)
  if(set.has(a)) set.delete(a); else set.add(a)
  emit('update:modelValue', { ...props.modelValue, amenities: Array.from(set) })
}

function updateCap(e: Event){
  const v = Number((e.target as HTMLInputElement).value)
  emit('update:modelValue', { ...props.modelValue, minCapacity: v })
}

function toggleAllSpaces(){
  emit('update:modelValue', { ...props.modelValue, allSpaces: !props.modelValue.allSpaces })
}

function updateDate(e: Event){
  const v = (e.target as HTMLInputElement).value || null
  emit('update:modelValue', { ...props.modelValue, dateISO: v })
}

function fmt(n:number){ return (n<10? '0'+n : ''+n) }
function buildSlotStarts(startHour=9, count=9, slot=80, brk=10){
  const out:string[]=[]
  const start=startHour*60
  const step=slot+brk
  for(let i=0;i<count;i++){ const minutes=start+i*step; const hh=Math.floor(minutes/60); const mm=minutes%60; out.push(`${fmt(hh)}:${fmt(mm)}`) }
  return out
}
const slots = buildSlotStarts()
function toggleSlot(t: string){
  const set = new Set(props.modelValue.slots)
  if(set.has(t)) set.delete(t); else set.add(t)
  emit('update:modelValue', { ...props.modelValue, slots: Array.from(set).sort() })
}
</script>

<template>
  <div class="rounded-2xl border border-white/5 bg-tg-elev p-4 animate-slide-up">
    <div class="flex items-center justify-between">
      <h4 class="text-base font-semibold text-white">Фильтры</h4>
      <button class="text-sm text-tg-muted hover:text-white/80" @click="$emit('update:modelValue', { amenities: [], minCapacity: 1, allSpaces: false, dateISO: null, slots: [] })">Сбросить</button>
    </div>

    <div class="mt-3 flex items-center justify-between">
      <div class="text-sm text-tg-muted">По всем пространствам</div>
      <button @click="toggleAllSpaces" :aria-pressed="props.modelValue.allSpaces" class="relative h-7 w-14 rounded-full bg-white/10 transition">
        <span :class="['absolute top-0.5 h-6 w-6 rounded-full bg-white transition', props.modelValue.allSpaces ? 'right-0.5' : 'left-0.5']"></span>
      </button>
    </div>

    <div class="mt-4">
      <div class="mb-1 text-sm text-tg-muted">Удобства</div>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="a in props.amenityOptions"
          :key="a"
          @click="toggleAmenity(a)"
          class="rounded-full px-3 py-1.5 text-sm active:scale-95"
          :class="props.modelValue.amenities.includes(a) ? 'bg-tg-accent text-white shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7'"
        >{{ a }}</button>
      </div>
    </div>

    <div class="mt-4">
      <div class="mb-1 flex items-center justify-between text-sm text-tg-muted">
        <span>Вместимость от</span>
        <span class="text-white">{{ props.modelValue.minCapacity }}</span>
      </div>
      <input type="range" min="1" max="12" :value="props.modelValue.minCapacity" @input="updateCap" class="w-full accent-[var(--accent,theme(colors.tg-accent))] h-2" />
    </div>

    <div class="mt-4 grid gap-2">
      <div class="text-sm text-tg-muted">Дата и слоты</div>
      <input type="date" :value="props.modelValue.dateISO ?? ''" @input="updateDate" class="w-full rounded-lg bg-white/5 px-3 py-3 text-base text-white" />
      <div class="grid grid-cols-3 gap-1.5">
        <button
          v-for="t in slots"
          :key="t"
          @click="toggleSlot(t)"
          class="rounded-xl px-3 py-3 text-center text-base active:scale-95"
          :class="props.modelValue.slots.includes(t) ? 'bg-tg-accent text-white font-semibold shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text hover:bg-white/7'"
        >{{ t }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
