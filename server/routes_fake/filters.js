import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listFilters()))
r.post('/', (req,res)=>{
  const { name, type, options } = req.body
  res.json(fake.createFilter({ name, type, options }))
})
r.put('/:id', (req,res)=>{
  const id = req.params.id
  const { name, type, options } = req.body
  res.json(fake.updateFilter(id, { name, type, options }))
})
r.delete('/:id', (req,res)=> res.json(fake.deleteFilter(req.params.id)))

export default r
