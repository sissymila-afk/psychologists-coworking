import { Router } from 'express'
import { crud } from './util.js'
const r = Router(); const m = crud('spaces')

r.get('/', async (req,res)=> res.json(await m.list()))
r.post('/', async (req,res)=> res.json(await m.create({ name: req.body.name })))
r.put('/:id', async (req,res)=> res.json(await m.update(req.params.id, { name: req.body.name })))
r.delete('/:id', async (req,res)=> res.json(await m.remove(req.params.id)))

export default r
