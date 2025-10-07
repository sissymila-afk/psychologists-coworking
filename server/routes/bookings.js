import { Router } from 'express'
import { query } from '../db.js'
const r = Router()

r.get('/', async (req,res)=>{ const { rows } = await query('SELECT * FROM bookings ORDER BY date DESC'); res.json(rows) })

r.post('/', async (req,res)=>{
  const { room_id, date, slot, total_price } = req.body
  try{
    const { rows } = await query(`INSERT INTO bookings(room_id, date, slot, total_price) VALUES ($1,$2,$3,$4) RETURNING *`, [room_id, date, slot, total_price])
    res.json(rows[0])
  }catch(e){
    if (e && e.code === '23505') return res.status(409).json({ error: 'slot taken' })
    throw e
  }
})

r.delete('/:id', async (req,res)=>{ await query(`DELETE FROM bookings WHERE id=$1`, [req.params.id]); res.json({ ok: true }) })

export default r
