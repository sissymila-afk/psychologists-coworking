<script setup lang="ts">
interface Space { id: string; name: string }
interface Props { spaces: Space[]; activeId: string }
const props = defineProps<Props>()
const emit = defineEmits<{ 'update:active-id': [string] }>()
</script>

<template>
  <div class="no-scrollbar -mx-4 overflow-x-auto px-4">
    <div class="inline-flex gap-2 animate-slide-up">
      <button
        v-for="s in props.spaces"
        :key="s.id"
        @click="emit('update:active-id', s.id)"
        class="rounded-full px-4 py-2 text-base font-medium transition-colors active:scale-95"
        :class="s.id===props.activeId ? 'bg-tg-accent text-white shadow shadow-tg-accent/25' : 'bg-white/5 text-tg-text/90 hover:bg-white/7'"
      >
        {{ s.name }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.no-scrollbar{ scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar{ display: none; }
</style>
