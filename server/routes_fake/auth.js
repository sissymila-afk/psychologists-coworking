import { Router } from 'express'
import { fake } from '../fakeDb.js'

const r = Router()

function isAdminId(id){
  const list = (process.env.ADMIN_IDS || '').split(',').map(s=>s.trim()).filter(Boolean)
  return list.includes(String(id))
}

r.post('/telegram', (req,res)=>{
  const init = req.body
  const user = init?.user || init
  if (!user?.id) return res.status(400).json({ error: 'bad payload' })
  fake.upsertUser({ id: Number(user.id), username: user.username || null, first_name: user.first_name || null, last_name: user.last_name || null, photo_url: user.photo_url || null })
  if (isAdminId(user.id)) fake.setAdmin(Number(user.id))
  res.json({ ok: true, user, isAdmin: isAdminId(user.id) })
})

r.get('/me/:id', (req,res)=>{
  const id = Number(req.params.id)
  const user = fake.getUser(id)
  if (!user) return res.status(404).json({ error: 'not found' })
  res.json({ ...user, is_admin: fake.isAdmin(id) })
})

export default r
