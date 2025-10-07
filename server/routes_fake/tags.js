import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listTags()))
r.post('/', (req,res)=> res.json(fake.createTag(req.body.name)))
r.delete('/:name', (req,res)=> res.json(fake.deleteTag(req.params.name)))

export default r
