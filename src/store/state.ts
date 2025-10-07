import { reactive, ref, computed } from 'vue'

export interface Room {
  id: string
  name: string
  capacity: number
  pricePerHour: number
  images: string[]
  amenities: string[]
  spaceId: string
  description: string
}

export interface Space { id: string; name: string }
export interface Promotion { id: string; title: string; text: string }
export interface NewsItem { id: string; title: string; date: string }
export interface Booking { id: string; roomId: string; dateISO: string; slots: string[]; totalPrice: number }
export interface Profile { name: string; email?: string; phone?: string }

export interface AuthState {
  telegramUser: null | {
    id: number
    username?: string
    first_name?: string
    last_name?: string
    photo_url?: string
    language_code?: string
    is_premium?: boolean
  }
  isAdmin: boolean
}

function uid(prefix='id'): string{
  return `${prefix}_${Math.random().toString(36).slice(2,10)}${Date.now().toString(36)}`
}

export const state = reactive({
  spaces: [
    { id: 'space-last', name: 'Последний' },
    { id: 'space-drob8', name: 'Дробь 8' },
    { id: 'space-yaki', name: 'Якиманка' },
    { id: 'space-presn', name: 'Пресня' },
  ],
  rooms: [
    {
      id: 'r1',
      name: 'Кабинет №1',
      capacity: 4,
      pricePerHour: 600,
      spaceId: 'space-drob8',
      images: [
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=1400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?q=80&w=1400&auto=format&fit=crop',
      ],
      amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi-Fi'],
      description: 'Уютный кабинет с естественным светом, подходит для интервью и микрогрупповой работы.',
    },
    {
      id: 'r2',
      name: 'Фокус-комната',
      capacity: 2,
      pricePerHour: 450,
      spaceId: 'space-presn',
      images: [
        'https://images.unsplash.com/photo-1527236438218-d82077ae1f85?q=80&w=1400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400&auto=format&fit=crop',
      ],
      amenities: ['Тишина', 'Розетки', 'Wi-Fi'],
      description: 'Комната для фокуса и звонков, акустическая обработка и регулируемое освещение.',
    },
    {
      id: 'r3',
      name: 'Переговорная "Скай"',
      capacity: 6,
      pricePerHour: 800,
      spaceId: 'space-yaki',
      images: [
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1461988091159-192b6df7054f?q=80&w=1400&auto=format&fit=crop',
      ],
      amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi-Fi'],
      description: 'Переговорная на 6 человек, современное оборудование для презентаций.',
    },
    {
      id: 'r4',
      name: 'Рабочая зона "Лаунж"',
      capacity: 8,
      pricePerHour: 350,
      spaceId: 'space-last',
      images: [
        'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?q=80&w=1400&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1507209696998-3c532be9b2b1?q=80&w=1400&auto=format&fit=crop',
      ],
      amenities: ['Wi-Fi', 'Розетки', 'Кухня рядом'],
      description: 'Лаунж-зона с мягкими креслами и столами; идеальна для креативных сессий.',
    },
  ],
  tags: [] as string[],
  filtersDefinitions: [] as { id: string; name: string; type: 'toggle'|'range'|'select'; options?: string[] }[],
  promotions: [
    { id:'p1', title:'-20% в будни до 12:00', text:'Скидка действует во всех пространствах при раннем бронировании.' },
    { id:'p2', title:'3 часа = 4', text:'Оплатите 3 часа — получите четвертый в подарок.' },
  ],
  news: [
    { id:'n1', title:'Открыли новую переговорную на Пресне', date: new Date().toLocaleDateString('ru-RU') },
    { id:'n2', title:'Запустили еженедельные лекции для резидентов', date: new Date(Date.now()-86400000*2).toLocaleDateString('ru-RU') },
  ],
  bookings: [] as Booking[],
  profile: { name: 'Гость' } as Profile,
  auth: { telegramUser: null, isAdmin: false } as AuthState,
})

export const derived = {
  allAmenities: computed(() => Array.from(new Set(state.rooms.flatMap(r=>r.amenities)) )),
}

// Initialize tags from current amenities if empty
if (state.tags.length === 0) state.tags = derived.allAmenities.value

export const actions = {
  uid,
  addSpace(data: Omit<Space,'id'>){ state.spaces = [...state.spaces, { id: uid('space'), ...data }] },
  updateSpace(id: string, patch: Partial<Space>){ state.spaces = state.spaces.map(s=> s.id===id ? { ...s, ...patch } : s) },
  removeSpace(id: string){ state.spaces = state.spaces.filter(s=> s.id!==id); state.rooms = state.rooms.filter(r=> r.spaceId!==id) },

  addRoom(data: Omit<Room,'id'>){ state.rooms = [...state.rooms, { id: uid('room'), ...data }] },
  updateRoom(id: string, patch: Partial<Room>){ state.rooms = state.rooms.map(r=> r.id===id ? { ...r, ...patch } : r) },
  removeRoom(id: string){ state.rooms = state.rooms.filter(r=> r.id!==id) },

  addTag(name: string){ if(!state.tags.includes(name)) state.tags = [...state.tags, name] },
  removeTag(name: string){ state.tags = state.tags.filter(t=> t!==name); state.rooms = state.rooms.map(r=> ({ ...r, amenities: r.amenities.filter(a=> a!==name) })) },

  addFilter(def: { id?: string; name: string; type: 'toggle'|'range'|'select'; options?: string[] }){ const id = def.id ?? uid('filter'); state.filtersDefinitions = [...state.filtersDefinitions, { ...def, id }] },
  updateFilter(id: string, patch: Partial<{ name: string; type: 'toggle'|'range'|'select'; options?: string[] }>){ state.filtersDefinitions = state.filtersDefinitions.map(f=> f.id===id ? { ...f, ...patch } : f) },
  removeFilter(id: string){ state.filtersDefinitions = state.filtersDefinitions.filter(f=> f.id!==id) },

  addPromotion(data: Omit<Promotion,'id'>){ state.promotions = [...state.promotions, { id: uid('promo'), ...data }] },
  updatePromotion(id: string, patch: Partial<Promotion>){ state.promotions = state.promotions.map(p=> p.id===id ? { ...p, ...patch } : p) },
  removePromotion(id: string){ state.promotions = state.promotions.filter(p=> p.id!==id) },

  addNews(data: Omit<NewsItem,'id'>){ state.news = [...state.news, { id: uid('news'), ...data }] },
  updateNews(id: string, patch: Partial<NewsItem>){ state.news = state.news.map(n=> n.id===id ? { ...n, ...patch } : n) },
  removeNews(id: string){ state.news = state.news.filter(n=> n.id!==id) },

  addBooking(b: Booking){
    const conflict = state.bookings.some(x => x.roomId===b.roomId && x.dateISO.slice(0,10)===b.dateISO && x.slots.some(s=> b.slots.includes(s)))
    if (conflict) throw new Error('Слот уже забронирован')
    state.bookings = [b, ...state.bookings]
  },
  setProfile(p: Profile){ state.profile = p },
  setAuth(a: Partial<AuthState>){ state.auth = { ...state.auth, ...a } },
}
