<script setup lang="ts">
import { reactive } from 'vue'
import { state, actions } from '@/store/state'

const ui = reactive({ section: 'rooms' as 'rooms'|'spaces'|'tags'|'filters'|'promos'|'news' })

const newSpace = reactive({ name: '' })
const newTag = reactive({ name: '' })
const newPromo = reactive({ title: '', text: '' })
const newNews = reactive({ title: '', date: new Date().toLocaleDateString('ru-RU') })
const newRoom = reactive({ name: '', spaceId: '', capacity: 1, pricePerHour: 0, description: '', images: '' as string, amenities: '' as string })
const newFilter = reactive({ name: '', type: 'toggle' as 'toggle'|'range'|'select', options: '' as string })

function addSpace(){ if(!newSpace.name.trim()) return; actions.addSpace({ name: newSpace.name.trim() }); newSpace.name = '' }
function addTag(){ const n = newTag.name.trim(); if(!n) return; actions.addTag(n); newTag.name = '' }
function addPromo(){ if(!newPromo.title.trim() || !newPromo.text.trim()) return; actions.addPromotion({ title: newPromo.title.trim(), text: newPromo.text.trim() }); newPromo.title=''; newPromo.text='' }
function addNews(){ if(!newNews.title.trim()) return; actions.addNews({ title: newNews.title.trim(), date: newNews.date }); newNews.title=''; newNews.date = new Date().toLocaleDateString('ru-RU') }
function addRoom(){
  if(!newRoom.name.trim() || !newRoom.spaceId) return
  actions.addRoom({
    name: newRoom.name.trim(),
    spaceId: newRoom.spaceId,
    capacity: Math.max(1, Number(newRoom.capacity)),
    pricePerHour: Math.max(0, Number(newRoom.pricePerHour)),
    description: newRoom.description.trim(),
    images: newRoom.images.split(/[,\n]/).map(s=>s.trim()).filter(Boolean),
    amenities: newRoom.amenities.split(/[,\n]/).map(s=>s.trim()).filter(Boolean),
  })
  newRoom.name=''; newRoom.spaceId=''; newRoom.capacity=1; newRoom.pricePerHour=0; newRoom.description=''; newRoom.images=''; newRoom.amenities=''
}
function addFilter(){
  if(!newFilter.name.trim()) return
  const opts = newFilter.type==='select' ? newFilter.options.split(/[,\n]/).map(s=>s.trim()).filter(Boolean) : undefined
  actions.addFilter({ name: newFilter.name.trim(), type: newFilter.type, options: opts })
  newFilter.name=''; newFilter.type='toggle'; newFilter.options=''
}
</script>

<template>
  <div class="px-4 pt-3 pb-24 max-w-md mx-auto">
    <div class="mb-3 grid grid-cols-3 gap-1">
      <button v-for="tab in [['rooms','Кабинеты'],['spaces','Пространства'],['tags','Теги'],['filters','Фильтры'],['promos','Акции'],['news','Новости']]" :key="tab[0]" @click="ui.section=tab[0] as any" class="rounded-xl px-3 py-2 text-sm" :class="ui.section===tab[0] ? 'bg-white/15 text-white' : 'bg-white/5 text-tg-text'">{{ tab[1] }}</button>
    </div>

    <section v-if="ui.section==='spaces'" class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Пространства</h3>
      <div class="flex gap-2">
        <input v-model="newSpace.name" placeholder="Название" class="flex-1 rounded-lg bg-white/5 px-3 py-2 text-white" />
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addSpace">Добавить</button>
      </div>
      <ul class="mt-3 divide-y divide-white/5">
        <li v-for="s in state.spaces" :key="s.id" class="flex items-center justify-between py-2">
          <span>{{ s.name }}</span>
          <button class="text-red-400" @click="actions.removeSpace(s.id)">Удалить</button>
        </li>
      </ul>
    </section>

    <section v-else-if="ui.section==='tags'" class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Теги (удобства)</h3>
      <div class="flex gap-2">
        <input v-model="newTag.name" placeholder="Название" class="flex-1 rounded-lg bg-white/5 px-3 py-2 text-white" />
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addTag">Добавить</button>
      </div>
      <ul class="mt-3 flex flex-wrap gap-2">
        <li v-for="t in state.tags" :key="t" class="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5">
          <span>{{ t }}</span>
          <button class="text-red-400" @click="actions.removeTag(t)">✕</button>
        </li>
      </ul>
    </section>

    <section v-else-if="ui.section==='promos'" class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Акции</h3>
      <div class="grid gap-2">
        <input v-model="newPromo.title" placeholder="Заголовок" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <textarea v-model="newPromo.text" placeholder="Текст" class="rounded-lg bg-white/5 px-3 py-2 text-white"></textarea>
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addPromo">Добавить</button>
      </div>
      <ul class="mt-3 divide-y divide-white/5">
        <li v-for="p in state.promotions" :key="p.id" class="flex items-center justify-between py-2">
          <div>
            <div class="text-white font-medium">{{ p.title }}</div>
            <div class="text-tg-muted text-sm">{{ p.text }}</div>
          </div>
          <button class="text-red-400" @click="actions.removePromotion(p.id)">Удалить</button>
        </li>
      </ul>
    </section>

    <section v-else-if="ui.section==='news'" class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Новости</h3>
      <div class="grid gap-2">
        <input v-model="newNews.title" placeholder="Заголовок" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <input v-model="newNews.date" placeholder="Дата" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addNews">Добавить</button>
      </div>
      <ul class="mt-3 divide-y divide-white/5">
        <li v-for="n in state.news" :key="n.id" class="flex items-center justify-between py-2">
          <div>
            <div class="text-white font-medium">{{ n.title }}</div>
            <div class="text-tg-muted text-sm">{{ n.date }}</div>
          </div>
          <button class="text-red-400" @click="actions.removeNews(n.id)">Удалить</button>
        </li>
      </ul>
    </section>

    <section v-else-if="ui.section==='filters'" class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Фильтры</h3>
      <div class="grid gap-2">
        <input v-model="newFilter.name" placeholder="Название" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <select v-model="newFilter.type" class="rounded-lg bg-white/5 px-3 py-2 text-white">
          <option value="toggle">Переключатель</option>
          <option value="range">Диапазон</option>
          <option value="select">Список</option>
        </select>
        <textarea v-if="newFilter.type==='select'" v-model="newFilter.options" placeholder="Опции через запятую" class="rounded-lg bg-white/5 px-3 py-2 text-white"></textarea>
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addFilter">Добавить</button>
      </div>
      <ul class="mt-3 divide-y divide-white/5">
        <li v-for="f in state.filtersDefinitions" :key="f.id" class="flex items-center justify-between py-2">
          <div>
            <div class="text-white font-medium">{{ f.name }}</div>
            <div class="text-tg-muted text-xs">{{ f.type }}<span v-if="f.options && f.options.length">: {{ f.options.join(', ') }}</span></div>
          </div>
          <button class="text-red-400" @click="actions.removeFilter(f.id)">Удалить</button>
        </li>
      </ul>
    </section>

    <section v-else class="rounded-2xl border border-white/5 bg-tg-elev p-4">
      <h3 class="text-white font-semibold mb-3">Кабинеты</h3>
      <div class="grid gap-2">
        <input v-model="newRoom.name" placeholder="Название" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <select v-model="newRoom.spaceId" class="rounded-lg bg-white/5 px-3 py-2 text-white">
          <option value="">— Пространство —</option>
          <option v-for="s in state.spaces" :key="s.id" :value="s.id">{{ s.name }}</option>
        </select>
        <div class="grid grid-cols-2 gap-2">
          <input v-model.number="newRoom.capacity" type="number" min="1" placeholder="Вместимость" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
          <input v-model.number="newRoom.pricePerHour" type="number" min="0" placeholder="Цена/час" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        </div>
        <textarea v-model="newRoom.description" placeholder="Описание" class="rounded-lg bg-white/5 px-3 py-2 text-white"></textarea>
        <textarea v-model="newRoom.images" placeholder="Ссылки на изображения, через запятую или с новой строки" class="rounded-lg bg-white/5 px-3 py-2 text-white"></textarea>
        <input v-model="newRoom.amenities" placeholder="Теги/удобства через запятую" class="rounded-lg bg-white/5 px-3 py-2 text-white" />
        <button class="rounded-lg bg-tg-accent px-3 py-2 text-white" @click="addRoom">Добавить</button>
      </div>
      <ul class="mt-3 divide-y divide-white/5">
        <li v-for="r in state.rooms" :key="r.id" class="py-2">
          <div class="flex items-center justify-between">
            <div class="text-white font-medium">{{ r.name }}</div>
            <button class="text-red-400" @click="actions.removeRoom(r.id)">Удалить</button>
          </div>
          <div class="text-tg-muted text-xs">{{ r.description }}</div>
          <div class="text-tg-muted text-xs">{{ r.amenities.join(', ') }}</div>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
</style>
