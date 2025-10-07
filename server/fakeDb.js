import fs from 'fs'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

const dataPath = path.join(process.cwd(), 'server', 'data.json')

function uid() { return crypto.randomUUID() }

function read() {
  try {
    const raw = fs.readFileSync(dataPath, 'utf-8')
    return JSON.parse(raw)
  } catch {
    const initial = seed()
    fs.mkdirSync(path.dirname(dataPath), { recursive: true })
    fs.writeFileSync(dataPath, JSON.stringify(initial, null, 2))
    return initial
  }
}

function write(db) { fs.writeFileSync(dataPath, JSON.stringify(db, null, 2)) }

function seed() {
  const spaces = [
    { id: uid(), name: 'Последний' },
    { id: uid(), name: 'Дробь 8' },
    { id: uid(), name: 'Якиманка' },
    { id: uid(), name: 'Пресня' },
  ]
  const rooms = [
    {
      id: uid(), name: 'Кабинет №1', capacity: 3, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild6362-6430-4562-b039-616132646165/-/format/webp/noroot.png.webp',
        'https://optim.tildacdn.com/tild6665-3862-4866-a664-626663303963/-/format/webp/IMG_7305-min.jpg.webp',
        'https://optim.tildacdn.com/tild3331-6230-4263-b561-626639343930/-/format/webp/H79A3565-min.JPG.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №2', capacity: 15, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild6666-3730-4463-b364-323663373066/-/format/webp/noroot-2.png.webp',
        'https://optim.tildacdn.com/tild6466-3637-4363-a337-653036303536/-/format/webp/16.png.webp',
        'https://optim.tildacdn.com/tild6431-6332-4337-b063-396464393361/-/format/webp/34.png.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №3', capacity: 15, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild6632-3265-4633-b034-663264633962/-/format/webp/_DSC3898.jpg.webp',
        'https://optim.tildacdn.com/tild3361-6262-4064-a261-633132336536/-/format/webp/15.png.webp',
        'https://optim.tildacdn.com/tild3038-6238-4139-b437-376333376233/-/format/webp/_0181-2.jpg.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №4', capacity: 16, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild3966-3465-4830-b364-653930346662/-/format/webp/_0012-2.jpg.webp',
        'https://optim.tildacdn.com/tild3661-3064-4663-b933-373165653161/-/format/webp/_0142.jpg.webp',
        'https://optim.tildacdn.com/tild6566-3361-4331-a366-336161393161/-/format/webp/_0145.jpg.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №5', capacity: 2, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild6362-6430-4562-b039-616132646165/-/format/webp/noroot.png.webp',
        'https://optim.tildacdn.com/tild6665-3862-4866-a664-626663303963/-/format/webp/IMG_7305-min.jpg.webp',
        'https://optim.tildacdn.com/tild3331-6230-4263-b561-626639343930/-/format/webp/H79A3565-min.JPG.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Зал 1', capacity: 50, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild3766-3061-4362-b963-376665633635/-/format/webp/26jpg.png.webp',
        'https://optim.tildacdn.com/tild3537-3738-4538-a637-303334613835/-/format/webp/27.png.webp',
        'https://optim.tildacdn.com/tild6438-3033-4965-b137-646637393263/-/format/webp/18.png.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Зал 2', capacity: 85, price_per_hour: 700, space_id: spaces[1].id, description: 'Уютный кабинет с естественным светом, подходит для интервью и работы 1 на 1.', images: [
        'https://optim.tildacdn.com/tild3835-6337-4131-b732-353731343437/-/format/webp/17.png.webp',
        'https://optim.tildacdn.com/tild3239-6638-4965-b436-303962316165/-/format/webp/19.png.webp',
        'https://optim.tildacdn.com/tild3632-3261-4133-a136-363066383865/-/format/webp/25.png.webp',
      ], amenities: ['TV', 'Маркерная стена', 'Кофе/чай', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №1', capacity: 4, price_per_hour: 700, space_id: spaces[3].id, description: 'Подходит для индивидуальных консультаций, а также групп. Два удобных кресла, большой диван и стулья для дополнительной посадки.', images: [
        'https://optim.tildacdn.com/tild3934-3635-4837-b164-396136363238/-/format/webp/_LVC8509.jpg.webp',
        'https://optim.tildacdn.com/tild6630-3236-4661-b339-323536396131/-/format/webp/_LVC8506.jpg.webp',
      ], amenities: ['Тишина', 'Розетки', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №2', capacity: 2, price_per_hour: 700, space_id: spaces[3].id, description: 'Подходит для индивидуальных консультаций, а также групп. Два удобных кресла, большой диван и стулья для дополнительной посадки.', images: [
        'https://optim.tildacdn.com/tild3534-3531-4764-b334-313737613566/-/format/webp/2024-11-05_195640.jpg.webp',
      ], amenities: ['Тишина', 'Розетки', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №3', capacity: 3, price_per_hour: 700, space_id: spaces[3].id, description: 'Подходит для индивидуальных консультаций, а также групп. Два удобных кресла, большой диван и стулья для дополнительной посадки.', images: [
        'https://optim.tildacdn.com/tild3930-3437-4137-b162-616466613830/-/format/webp/_LVC8678.jpg.webp',
        'https://optim.tildacdn.com/tild3838-3864-4234-b737-653038666364/-/format/webp/_LVC8686.jpg.webp',
      ], amenities: ['Тишина', 'Розетки', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №4', capacity: 10, price_per_hour: 700, space_id: spaces[3].id, description: 'Подходит для индивидуальных консультаций, а также групп. Два удобных кресла, большой диван и стулья для дополнительной посадки.', images: [
        'https://optim.tildacdn.com/tild3061-6235-4563-b239-336461316234/-/format/webp/_LVC8532.jpg.webp',
        'https://optim.tildacdn.com/tild3934-3637-4033-b735-626431346338/-/format/webp/_LVC8546.jpg.webp',
      ], amenities: ['Тишина', 'Розетки', 'Wi‑Fi']
    },
    {
      id: uid(), name: '��абинет №5', capacity: 2, price_per_hour: 700, space_id: spaces[3].id, description: 'Подходит для индивидуальных консультаций, а также групп. Два удобных кресла, большой диван и стулья для дополнительной посадки.', images: [
        'https://optim.tildacdn.com/tild3336-3130-4232-a230-643333376139/-/format/webp/IMG_6719.JPG.webp',
        'https://optim.tildacdn.com/tild3733-3764-4531-b833-386132346163/-/format/webp/2024-11-04_163423.jpg.webp',
      ], amenities: ['Тишина', 'Розетки', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №1', capacity: 8, price_per_hour: 700, space_id: spaces[2].id, description: 'Кабинеты 1 и 2 достаточно просторные (по 16м2), поэтому, помимо индивидуальных встреч, в них проводятся групповые мероприятия на 8 человек: интервизии, арт-практики, языковые занятия, тренинги. Кабинеты 3, 4 и 5 поменьше (10м2, 10м2 и 14 м2 соответственно): они подойдут для индивидуальных, семейных и онлайн-консультаций, личных и рабочих разговоров, массажа.', images: [
        'https://optim.tildacdn.com/tild6131-3366-4636-b135-383831313262/-/format/webp/DSCF1300-min.jpg.webp',
        'https://optim.tildacdn.com/tild3833-3432-4535-b133-643264653935/-/format/webp/DSCF1303-min.jpg.webp',
      ], amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №2', capacity: 8, price_per_hour: 700, space_id: spaces[2].id, description: 'Кабинеты 1 и 2 достаточно просторные (по 16м2), поэтому, помимо индивидуальных встреч, в них проводятся групповые мероприятия на 8 человек: интервизии, арт-практики, языковые занятия, тренинги. Кабинеты 3, 4 и 5 поменьше (10м2, 10м2 и 14 м2 соответственно): они подойдут для индивидуальных, семейных и онлайн-консультаций, личных и рабочих разговоров, массажа.', images: [
        'https://optim.tildacdn.com/tild3362-3361-4336-a462-643630303437/-/format/webp/DSCF1324-min.jpg.webp',
        'https://optim.tildacdn.com/tild3161-3333-4163-b339-666239303633/-/format/webp/DSCF1348-min.jpg.webp',
      ], amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №3', capacity: 2, price_per_hour: 700, space_id: spaces[2].id, description: 'Кабинеты 1 и 2 достаточно просторные (по 16м2), поэтому, помимо индивидуальных встреч, в них проводятся групповые мероприятия на 8 человек: интервизии, арт-практики, языковые занятия, тренинги. Кабинеты 3, 4 и 5 поменьше (10м2, 10м2 и 14 м2 соответственно): они подойдут для индивидуальных, семейных и онлайн-консультаций, личных и рабочих разговоров, массажа.', images: [
        'https://optim.tildacdn.com/tild6361-3966-4033-a339-313938623761/-/format/webp/DSCF1283-min.jpg.webp',
        'https://optim.tildacdn.com/tild3166-3365-4237-b835-353632333732/-/format/webp/DSCF1290-min.jpg.webp',
      ], amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №4', capacity: 2, price_per_hour: 700, space_id: spaces[2].id, description: 'Кабинеты 1 и 2 достаточно просторные (по 16м2), поэтому, помимо индивидуальных встреч, в них проводятся групповые мероприятия на 8 человек: интервизии, арт-практики, языковые занятия, тренинги. Кабинеты 3, 4 и 5 поменьше (10м2, 10м2 и 14 м2 соответственно): они подойдут для индивидуальных, семейных и онлайн-консультаций, личных и рабочих разговоров, массажа.', images: [
        'https://optim.tildacdn.com/tild3562-6637-4431-b833-663861343736/-/format/webp/DSCF1258-min.jpg.webp',
        'https://optim.tildacdn.com/tild6132-6262-4439-b265-303532656333/-/format/webp/DSCF1259-min.jpg.webp',
      ], amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №5', capacity: 2, price_per_hour: 700, space_id: spaces[2].id, description: 'Кабинеты 1 и 2 достаточно просторные (по 16м2), поэтому, помимо индивидуальных встреч, в них проводятся групповые мероприятия на 8 человек: интервизии, арт-практики, языковые занятия, тренинги. Кабинеты 3, 4 и 5 поменьше (10м2, 10м2 и 14 м2 соответственно): они подойдут для индивидуальных, семейных и онлайн-консультаций, личных и рабочих разговоров, массажа.', images: [
        'https://optim.tildacdn.com/tild6366-3430-4437-a433-616239316634/-/format/webp/DSCF1387-min.jpg.webp',
        'https://optim.tildacdn.com/tild3236-3537-4761-b562-386638373434/-/format/webp/DSCF1405-min.jpg.webp',
      ], amenities: ['Проектор', 'Доска', 'Кондиционер', 'Wi‑Fi']
    },
    {
      id: uid(), name: 'Кабинет №1', capacity: 5, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мастерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапи��, массажа. Есть коврики для йоги и массажный стол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild6464-3438-4565-b931-656463656336/-/format/webp/2.jpg.webp',
        'https://optim.tildacdn.com/tild6132-6335-4238-a537-303664666637/-/format/webp/20.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', 'Кухня рядом']
    },
    {
      id: uid(), name: 'Кабинет №2', capacity: 3, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мастерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапии, массажа. Есть коврики для йоги и массажный стол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild3038-6163-4461-b166-333533333832/-/format/webp/__2020-07-26__111014.png.webp',
        'https://optim.tildacdn.com/tild3264-3334-4133-a362-333263346162/-/format/webp/__2020-07-26__111026.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', '��ухня рядом']
    },
    {
      id: uid(), name: 'Кабинет №3', capacity: 2, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мастерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапии, массажа. Есть коврики для йоги и массажный стол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild6430-6364-4065-a630-613939623563/-/format/webp/__2020-07-26__111118.jpg.webp',
        'https://optim.tildacdn.com/tild3135-3134-4932-a431-653333393638/-/format/webp/__2020-07-26__111128.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', 'Кухня рядом']
    },
    {
      id: uid(), name: 'Кабинет №4', capacity: 3, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мастерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапии, массажа. Есть коврики для йоги и массажный стол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild3733-3830-4436-b333-376463633336/-/format/webp/__2020-07-26__111213.jpg.webp',
        'https://optim.tildacdn.com/tild3534-3230-4631-b161-343265663835/-/format/webp/__2020-07-26__111249.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', 'Кухня рядом']
    },
    {
      id: uid(), name: 'Кабинет №5', capacity: 2, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мас��ерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапии, массажа. Есть коврики для йоги и массажный стол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild3064-3336-4166-a364-643039636638/-/format/webp/__2020-07-26__111414.jpg.webp',
        'https://optim.tildacdn.com/tild3066-3737-4437-b236-653866366632/-/format/webp/__2020-07-26__111341.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', 'Кухня рядом']
    },
    {
      id: uid(), name: 'Зал', capacity: 8, price_per_hour: 700, space_id: spaces[0].id, description: 'В во всех кабинетах можно проводить индивидуальные, семейные и онлайн-консультации, личные и рабочие встречи. Зал подходит для групповых мероприятий до 10 человек: арт-мастерских, занятий йогой в индивидуальном формате или в формате мини-группы, телесной терапии, массажа. Есть коврики для йоги и массажный ��тол, которыми можно воспользоваться бесплатно.', images: [
        'https://optim.tildacdn.com/tild3935-6430-4865-b561-393430333865/-/format/webp/12-min.jpg.webp',
        'https://optim.tildacdn.com/tild6664-3238-4231-a133-313239653064/-/format/webp/15-min.jpg.webp',
      ], amenities: ['Wi‑Fi', 'Розетки', 'Кухня рядом']
    },
  ]
  const tags = Array.from(new Set(rooms.flatMap(r => r.amenities))).sort()
  const filters = []
  const promotions = [
    { id: uid(), title: '-20% в будни до 12:00', text: 'Скидка действует во всех пространствах при раннем бронировании.' },
    { id: uid(), title: '3 часа = 4', text: 'Оплатите 3 часа — получите четвертый в подарок.' },
  ]
  const news = [
    { id: uid(), title: 'Открыли новую переговорную на Пресне', date: new Date().toLocaleDateString('ru-RU') },
    { id: uid(), title: 'Запустили еженедельные лекции для резидентов', date: new Date(Date.now() - 86400000 * 2).toLocaleDateString('ru-RU') },
  ]
  const users = []
  const roles = [{ name: 'admin' }]
  const user_roles = []
  const bookings = []
  const sessions = []
  return { spaces, rooms, tags, filters, promotions, news, users, roles, user_roles, bookings, sessions }
}

let db = read()

export const fake = {
  listSpaces() { return db.spaces },
  createSpace({ name }) { const s = { id: uid(), name }; db.spaces.push(s); write(db); return s },
  updateSpace(id, { name }) { const s = db.spaces.find(x => x.id === id); if (!s) return null; s.name = name ?? s.name; write(db); return s },
  deleteSpace(id) { db.spaces = db.spaces.filter(x => x.id !== id); db.rooms = db.rooms.filter(r => r.space_id !== id); write(db); return { ok: true } },

  listRooms() { return db.rooms },
  createRoom(data) { const r = { id: uid(), images: [], description: '', amenities: [], ...data }; db.rooms.push(r); for (const t of (r.amenities || [])) { if (!db.tags.includes(t)) db.tags.push(t) } write(db); return r },
  updateRoom(id, patch) { const r = db.rooms.find(x => x.id === id); if (!r) return null; Object.assign(r, patch); if (patch.amenities) { for (const t of patch.amenities) { if (!db.tags.includes(t)) db.tags.push(t) } } write(db); return r },
  deleteRoom(id) { db.rooms = db.rooms.filter(x => x.id !== id); write(db); return { ok: true } },

  listTags() { return db.tags },
  createTag(name) { if (!db.tags.includes(name)) db.tags.push(name); write(db); return { name } },
  deleteTag(name) { db.tags = db.tags.filter(t => t !== name); db.rooms = db.rooms.map(r => ({ ...r, amenities: (r.amenities || []).filter(a => a !== name) })); write(db); return { ok: true } },

  listFilters() { return db.filters },
  createFilter({ name, type, options }) { const f = { id: uid(), name, type, options: options?.length ? options : null }; db.filters.push(f); write(db); return f },
  updateFilter(id, patch) { const f = db.filters.find(x => x.id === id); if (!f) return null; Object.assign(f, patch); write(db); return f },
  deleteFilter(id) { db.filters = db.filters.filter(x => x.id !== id); write(db); return { ok: true } },

  listPromotions() { return db.promotions },
  createPromotion({ title, text }) { const p = { id: uid(), title, text }; db.promotions.push(p); write(db); return p },
  updatePromotion(id, patch) { const p = db.promotions.find(x => x.id === id); if (!p) return null; Object.assign(p, patch); write(db); return p },
  deletePromotion(id) { db.promotions = db.promotions.filter(x => x.id !== id); write(db); return { ok: true } },

  listNews() { return db.news },
  createNews({ title, date }) { const n = { id: uid(), title, date }; db.news.push(n); write(db); return n },
  updateNews(id, patch) { const n = db.news.find(x => x.id === id); if (!n) return null; Object.assign(n, patch); write(db); return n },
  deleteNews(id) { db.news = db.news.filter(x => x.id !== id); write(db); return { ok: true } },

  upsertUser(u) { const i = db.users.findIndex(x => x.id === u.id); if (i === -1) db.users.push(u); else db.users[i] = { ...db.users[i], ...u }; write(db); return u },
  setAdmin(userId) { if (!db.user_roles.find(x => x.user_id === userId && x.role_name === 'admin')) db.user_roles.push({ user_id: userId, role_name: 'admin' }); write(db) },
  isAdmin(userId) { return !!db.user_roles.find(x => x.user_id === userId && x.role_name === 'admin') },
  getUser(id) { return db.users.find(x => x.id === id) || null },

  listBookings() { return db.bookings },
  createBooking({ room_id, date, slot, total_price }) {
    if (db.bookings.find(b => b.room_id === room_id && b.date === date && b.slot === slot)) {
      const e = new Error('slot taken'); e.code = 'E_CONFLICT'; throw e
    }
    const b = { id: uid(), room_id, date, slot, total_price }
    db.bookings.unshift(b); write(db); return b
  },
  deleteBooking(id) { db.bookings = db.bookings.filter(b => b.id !== id); write(db); return { ok: true } },
}
