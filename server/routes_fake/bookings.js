import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listBookings()))
r.post('/', (req,res)=>{
  try{
    const { room_id, date, slot, total_price } = req.body
    const b = fake.createBooking({ room_id, date, slot, total_price })
    res.json(b)
  }catch(e){
    if (e && e.code === 'E_CONFLICT') return res.status(409).json({ error: 'slot taken' })
    res.status(500).json({ error: String(e?.message || e) })
  }
})
r.delete('/:id', (req,res)=> res.json(fake.deleteBooking(req.params.id)))

export default r
