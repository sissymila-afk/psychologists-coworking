import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listSpaces()))
r.post('/', (req,res)=> res.json(fake.createSpace({ name: req.body.name })))
r.put('/:id', (req,res)=> res.json(fake.updateSpace(req.params.id, { name: req.body.name })))
r.delete('/:id', (req,res)=> res.json(fake.deleteSpace(req.params.id)))

export default r
