import { Router } from 'express'
import { crud } from './util.js'
const r = Router(); const m = crud('promotions')

r.get('/', async (req,res)=> res.json(await m.list()))
r.post('/', async (req,res)=> res.json(await m.create({ title: req.body.title, text: req.body.text })))
r.put('/:id', async (req,res)=> res.json(await m.update(req.params.id, { title: req.body.title, text: req.body.text })))
r.delete('/:id', async (req,res)=> res.json(await m.remove(req.params.id)))

export default r
