import { Router } from 'express'
import { query } from '../fakeDb.js'
const r = Router()

r.get('/', async (req,res)=>{
  const { rows } = await query('SELECT * FROM rooms ORDER BY name')
  res.json(rows)
})

r.post('/', async (req,res)=>{
  const { name, capacity, price_per_hour, space_id, description, images, amenities } = req.body
  const { rows } = await query(
    `INSERT INTO rooms(name, capacity, price_per_hour, space_id, description, images)
     VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [name, capacity, price_per_hour, space_id, description || null, images || []]
  )
  if (Array.isArray(amenities)){
    for (const t of amenities){
      await query(`INSERT INTO tags(name) VALUES ($1) ON CONFLICT DO NOTHING`, [t])
      await query(`INSERT INTO room_tags(room_id, tag_name) VALUES ($1,$2) ON CONFLICT DO NOTHING`, [rows[0].id, t])
    }
  }
  res.json(rows[0])
})

r.put('/:id', async (req,res)=>{
  const id = req.params.id
  const allowed = ['name','capacity','price_per_hour','space_id','description','images']
  const patch = {}
  for (const k of allowed){ if (k in req.body) patch[k] = req.body[k] }
  if (Object.keys(patch).length){
    const set = Object.keys(patch).map((k,i)=>`${k}=$${i+1}`).join(',')
    const { rows } = await query(`UPDATE rooms SET ${set} WHERE id=$${Object.keys(patch).length+1} RETURNING *`, [...Object.values(patch), id])
    if (req.body.amenities){
      await query(`DELETE FROM room_tags WHERE room_id=$1`, [id])
      for (const t of req.body.amenities){
        await query(`INSERT INTO tags(name) VALUES ($1) ON CONFLICT DO NOTHING`, [t])
        await query(`INSERT INTO room_tags(room_id, tag_name) VALUES ($1,$2) ON CONFLICT DO NOTHING`, [id, t])
      }
    }
    return res.json(rows[0])
  }
  res.json({ ok: true })
})

r.delete('/:id', async (req,res)=>{
  await query(`DELETE FROM rooms WHERE id=$1`, [req.params.id])
  res.json({ ok: true })
})

export default r
