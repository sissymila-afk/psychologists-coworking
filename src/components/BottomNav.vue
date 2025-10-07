<script setup lang="ts">
const props = defineProps<{ current: 'home'|'book'|'profile' }>()
const emit = defineEmits<{ change: ['home'|'book'|'profile'] }>()
</script>

<template>
  <nav class="safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md pb-2">
    <div class="mx-4 rounded-2xl border border-white/10 bg-tg-elev/95 p-1.5 shadow-soft backdrop-blur">
      <div class="grid grid-cols-3 gap-1">
        <button
          class="group flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-medium"
          :class="props.current==='home' ? 'bg-white/10 text-white' : 'text-tg-text/80 hover:bg-white/5'"
          @click="emit('change','home')"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12L12 3l9 9v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-8Z"/></svg>
          <span>Главная</span>
        </button>
        <button
          class="group flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-medium"
          :class="props.current==='book' ? 'bg-white/10 text-white' : 'text-tg-text/80 hover:bg-white/5'"
          @click="emit('change','book')"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h12"/></svg>
          <span>Бронь</span>
        </button>
        <button
          class="group flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-base font-medium"
          :class="props.current==='profile' ? 'bg-white/10 text-white' : 'text-tg-text/80 hover:bg-white/5'"
          @click="emit('change','profile')"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm7 9a7 7 0 1 0-14 0"/></svg>
          <span>Профиль</span>
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.safe-bottom{ padding-bottom: max(0.5rem, env(safe-area-inset-bottom)); }
</style>
