<script setup lang="ts">
import { computed, reactive } from 'vue'
import HeaderBar from '@/components/HeaderBar.vue'
import SpaceTabs from '@/components/SpaceTabs.vue'
import RoomCard from '@/components/RoomCard.vue'
import BookingSheet from '@/components/BookingSheet.vue'
import FilterBar from '@/components/FilterBar.vue'
import BottomNav from '@/components/BottomNav.vue'
import MyBookings from '@/components/MyBookings.vue'
import HomeScreen from '@/components/HomeScreen.vue'
import ProfileScreen from '@/components/ProfileScreen.vue'
import RoomDetails from '@/components/RoomDetails.vue'
import AdminPanel from '@/components/admin/AdminPanel.vue'
import { state, actions } from '@/store/state'

const ui = reactive({
  activeTab: 'home' as 'home'|'book'|'profile'|'admin',
  activeSpaceId: state.spaces[0]?.id ?? '',
  bookingRoom: null as import('@/store/state').Room | null,
  detailsRoom: null as import('@/store/state').Room | null,
  filters: { amenities: [] as string[], minCapacity: 1, allSpaces: false, dateISO: null as string | null, slots: [] as string[] },
})

function overlaps(a: string[], b: string[]){ return a.some(x => b.includes(x)) }
const filteredRooms = computed(() => {
  const rooms = state.rooms
  const bookings = state.bookings
  const scope = ui.filters.allSpaces ? rooms : rooms.filter(r=> r.spaceId === ui.activeSpaceId)
  let res = scope
    .filter((r) => r.capacity >= ui.filters.minCapacity)
    .filter((r) => ui.filters.amenities.length ? ui.filters.amenities.every(a => r.amenities.includes(a)) : true)
  if (ui.filters.dateISO && ui.filters.slots.length){
    res = res.filter(r => !bookings.some(b => b.roomId===r.id && b.dateISO.slice(0,10)===ui.filters.dateISO && overlaps(b.slots, ui.filters.slots)))
  }
  return res
})

function openBooking(room: any) {
  ui.bookingRoom = room
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tg = (window as any)?.Telegram?.WebApp
  if (tg?.expand) tg.expand()
}

function closeBooking() { ui.bookingRoom = null }
function openDetails(room: any){ ui.detailsRoom = room }
function closeDetails(){ ui.detailsRoom = null }
</script>

<template>
  <div class="mx-auto max-w-md h-dvh bg-tg-bg text-tg-text selection:bg-tg-accent/30 overflow-hidden">
    <HeaderBar :title="ui.activeTab==='book' ? 'Бронирование' : ui.activeTab==='home' ? 'Главная' : 'Профиль'" />

    <div class="h-[calc(100dvh-56px)] overflow-y-auto no-scrollbar pad-for-nav animate-fade">
      <HomeScreen v-if="ui.activeTab==='home'" :rooms="state.rooms" :bookings="state.bookings" :promos="state.promotions" :news="state.news" />

      <main v-else-if="ui.activeTab==='book'" class="px-4 pt-3">
      <section>
        <SpaceTabs
          :spaces="state.spaces"
          :active-id="ui.activeSpaceId"
          @update:active-id="(v:string)=>ui.activeSpaceId=v"
        />
      </section>

      <section class="mt-3">
        <FilterBar :amenity-options="state.tags" v-model="ui.filters" />
      </section>

      <section class="mt-3 grid gap-4">
        <RoomCard
          v-for="room in filteredRooms"
          :key="room.id"
          :room="room"
          @book="openBooking"
          @details="openDetails"
        />
      </section>
    </main>

      <AdminPanel v-else-if="ui.activeTab==='admin'" />
      <ProfileScreen v-else :profile="state.profile" @open-admin="ui.activeTab='admin'" />
    </div>

    <BottomNav :current="ui.activeTab==='admin' ? 'profile' : ui.activeTab" @change="(t)=>ui.activeTab=t" />

    <RoomDetails v-if="ui.detailsRoom" :room="ui.detailsRoom" @close="closeDetails" @book="openBooking" />

    <BookingSheet
      v-if="ui.bookingRoom"
      :room="ui.bookingRoom"
      :bookings="state.bookings"
      @close="closeBooking"
      @confirm="actions.addBooking"
    />
  </div>
</template>

<style scoped>
.safe-bottom{ padding-bottom: max(1rem, env(safe-area-inset-bottom)); }
</style>
