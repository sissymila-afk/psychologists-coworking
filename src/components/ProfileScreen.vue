<script setup lang="ts">
import { ref } from 'vue'
import { state, actions } from '@/store/state'
import { initTelegram } from '@/utils/telegram'

interface Profile { name: string; phone?: string; email?: string }
const props = defineProps<{ profile: Profile }>()
const emit = defineEmits<{ 'open-admin': [] }>()

const nameInput = ref('')
const adminToggle = ref(false)

function openLink(url: string){ window.open(url, '_blank') }

function loginWithTelegram(){
  const user = initTelegram()
  if (user){
    actions.setAuth({ telegramUser: user, isAdmin: true })
    const name = [user.first_name, user.last_name].filter(Boolean).join(' ') || user.username || `ID ${user.id}`
    actions.setProfile({ name })
  }
}

function loginSimple(){
  const name = nameInput.value.trim() || 'Гость'
  actions.setAuth({ telegramUser: null, isAdmin: adminToggle.value })
  actions.setProfile({ name })
}
</script>

<template>
  <div class="mx-auto max-w-md px-4 pt-4 safe-bottom animate-fade">
    <section class="rounded-2xl border border-white/5 bg-tg-elev p-5 animate-pop">
      <div class="flex items-center gap-4">
        <div class="h-14 w-14 rounded-full bg-white/10 ring-1 ring-white/10"></div>
        <div>
          <div class="text-lg font-semibold text-white">{{ props.profile.name }}</div>
          <div class="text-xs text-tg-muted">{{ props.profile.email || 'email не указан' }}</div>
          <div class="text-xs text-tg-muted">{{ props.profile.phone || 'телефон не указан' }}</div>
        </div>
      </div>
    </section>

    <section class="mt-4 grid gap-2">
      <div class="rounded-xl bg-white/5 p-3">
        <div class="text-sm text-tg-muted mb-2">Простой вход</div>
        <div class="flex gap-2">
          <input v-model="nameInput" placeholder="Ваше имя" class="flex-1 rounded-lg bg-white/10 px-3 py-2 text-white" />
          <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="loginSimple">Войти</button>
        </div>
        <label class="mt-2 flex items-center gap-2 text-sm text-tg-text/90">
          <input type="checkbox" v-model="adminToggle" class="accent-[var(--accent,theme(colors.tg-accent))]" />
          Я администратор
        </label>
      </div>
      <button class="rounded-xl bg-white/5 px-5 py-3.5 text-left text-base text-tg-text hover:bg-white/7 active:scale-95" @click="loginWithTelegram">Войти через Telegram</button>
      <button v-if="state.auth.isAdmin" class="rounded-xl bg-white/5 px-5 py-3.5 text-left text-base text-tg-text hover:bg-white/7 active:scale-95" @click="$emit('open-admin')">Админ-панель</button>
      <button class="rounded-xl bg-white/5 px-5 py-3.5 text-left text-base text-tg-text hover:bg-white/7 active:scale-95" @click="openLink('mailto:support@coworking.local?subject=Ошибка в миниаппе')">Сообщить об ошибке</button>
      <button class="rounded-xl bg-white/5 px-5 py-3.5 text-left text-base text-tg-text hover:bg-white/7 active:scale-95" @click="openLink('https://example.com/docs')">Документы</button>
      <button class="rounded-xl bg-tg-accent px-5 py-3.5 text-left text-base font-semibold text-white active:scale-95" @click="openLink('https://t.me/coworking_admin')">Связаться с администратором</button>
    </section>
  </div>
</template>

<style scoped></style>
