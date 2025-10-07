import { Router } from 'express'
import { verifyInitData } from '../telegram.js'
import { query } from '../db.js'

const r = Router()

function isAdminId(id){
  const list = (process.env.ADMIN_IDS || '').split(',').map(s=>s.trim()).filter(Boolean)
  return list.includes(String(id))
}

r.post('/telegram', async (req, res) => {
  try{
    const botToken = process.env.BOT_TOKEN
    if (!botToken) return res.status(500).json({ error: 'BOT_TOKEN not set' })

    const valid = verifyInitData(req.body, botToken)
    if (!valid || !valid.user) return res.status(401).json({ error: 'invalid initData' })
    const u = valid.user

    await query(
      `INSERT INTO users (id, username, first_name, last_name, photo_url)
       VALUES ($1,$2,$3,$4,$5)
       ON CONFLICT (id) DO UPDATE SET username=EXCLUDED.username, first_name=EXCLUDED.first_name, last_name=EXCLUDED.last_name, photo_url=EXCLUDED.photo_url`,
      [u.id, u.username || null, u.first_name || null, u.last_name || null, u.photo_url || null]
    )

    if (isAdminId(u.id)){
      await query(`INSERT INTO roles(name) VALUES ('admin') ON CONFLICT DO NOTHING`)
      await query(`INSERT INTO user_roles(user_id, role_name) VALUES ($1,'admin') ON CONFLICT DO NOTHING`, [u.id])
    }

    res.json({ ok: true, user: u, isAdmin: isAdminId(u.id) })
  }catch(e){ res.status(500).json({ error: String(e?.message || e) }) }
})

r.get('/me/:id', async (req, res) => {
  const id = Number(req.params.id)
  const { rows } = await query(`SELECT u.*, EXISTS(SELECT 1 FROM user_roles ur WHERE ur.user_id=u.id AND ur.role_name='admin') AS is_admin FROM users u WHERE id=$1`, [id])
  if (!rows[0]) return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

export default r
