import { Router } from 'express'
import { crud } from './util.js'
const r = Router(); const m = crud('tags', 'name')

r.get('/', async (req,res)=> res.json(await m.list()))
r.post('/', async (req,res)=> res.json(await m.create({ name: req.body.name })))
r.delete('/:name', async (req,res)=> res.json(await m.remove(req.params.name)))

export default r
