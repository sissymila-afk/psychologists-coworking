import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listRooms()))
r.post('/', (req,res)=>{
  const { name, capacity, price_per_hour, space_id, description, images, amenities } = req.body
  res.json(fake.createRoom({ name, capacity, price_per_hour, space_id, description, images, amenities }))
})
r.put('/:id', (req,res)=>{
  const id = req.params.id
  const { name, capacity, price_per_hour, space_id, description, images, amenities } = req.body
  res.json(fake.updateRoom(id, { name, capacity, price_per_hour, space_id, description, images, amenities }))
})
r.delete('/:id', (req,res)=> res.json(fake.deleteRoom(req.params.id)))

export default r
