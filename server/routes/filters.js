import { Router } from 'express'
import { query } from '../db.js'
const r = Router()

r.get('/', async (req,res)=>{ const { rows } = await query('SELECT * FROM filters ORDER BY name'); res.json(rows) })
r.post('/', async (req,res)=>{
  const { name, type, options } = req.body
  const { rows } = await query(`INSERT INTO filters(name, type, options) VALUES ($1,$2,$3) RETURNING *`, [name, type, options || null])
  res.json(rows[0])
})
r.put('/:id', async (req,res)=>{
  const id = req.params.id
  const allowed = ['name','type','options']
  const patch = {}; for(const k of allowed){ if (k in req.body) patch[k]=req.body[k] }
  const set = Object.keys(patch).map((k,i)=>`${k}=$${i+1}`).join(',')
  const { rows } = await query(`UPDATE filters SET ${set} WHERE id=$${Object.keys(patch).length+1} RETURNING *`, [...Object.values(patch), id])
  res.json(rows[0])
})
r.delete('/:id', async (req,res)=>{ await query(`DELETE FROM filters WHERE id=$1`, [req.params.id]); res.json({ ok: true }) })

export default r
