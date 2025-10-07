import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import path from 'path'
import fs from 'fs'

const app = express()
app.use(express.json({ limit: '1mb' }))

const ORIGIN = process.env.APP_ORIGIN || '*'
app.use(cors({ origin: ORIGIN, credentials: true }))

const uploadsDir = path.join(process.cwd(), 'server', 'uploads')
fs.mkdirSync(uploadsDir, { recursive: true })
app.use('/uploads', express.static(uploadsDir))

const useFake = process.env.FAKE_DB === '1'

app.get('/api/health', (req, res) => res.json({ ok: true, driver: useFake ? 'fake' : 'pg' }))

if (useFake){
  const { default: authRouter } = await import('./routes_fake/auth.js')
  const { default: spacesRouter } = await import('./routes_fake/spaces.js')
  const { default: roomsRouter } = await import('./routes_fake/rooms.js')
  const { default: tagsRouter } = await import('./routes_fake/tags.js')
  const { default: filtersRouter } = await import('./routes_fake/filters.js')
  const { default: promotionsRouter } = await import('./routes_fake/promotions.js')
  const { default: newsRouter } = await import('./routes_fake/news.js')
  const { default: bookingsRouter } = await import('./routes_fake/bookings.js')
  app.use('/api/auth', authRouter)
  app.use('/api/spaces', spacesRouter)
  app.use('/api/rooms', roomsRouter)
  app.use('/api/tags', tagsRouter)
  app.use('/api/filters', filtersRouter)
  app.use('/api/promotions', promotionsRouter)
  app.use('/api/news', newsRouter)
  app.use('/api/bookings', bookingsRouter)
} else {
  const { default: authRouter } = await import('./routes/auth.js')
  const { default: spacesRouter } = await import('./routes/spaces.js')
  const { default: roomsRouter } = await import('./routes/rooms.js')
  const { default: tagsRouter } = await import('./routes/tags.js')
  const { default: filtersRouter } = await import('./routes/filters.js')
  const { default: promotionsRouter } = await import('./routes/promotions.js')
  const { default: newsRouter } = await import('./routes/news.js')
  const { default: bookingsRouter } = await import('./routes/bookings.js')
  app.use('/api/auth', authRouter)
  app.use('/api/spaces', spacesRouter)
  app.use('/api/rooms', roomsRouter)
  app.use('/api/tags', tagsRouter)
  app.use('/api/filters', filtersRouter)
  app.use('/api/promotions', promotionsRouter)
  app.use('/api/news', newsRouter)
  app.use('/api/bookings', bookingsRouter)
}

const port = Number(process.env.PORT || 3001)
app.listen(port, () => console.log(`API listening on :${port} (driver: ${useFake ? 'fake' : 'pg'})`))
