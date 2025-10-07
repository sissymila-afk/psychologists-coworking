import { Router } from 'express'
import { crud } from './util.js'
const r = Router(); const m = crud('news')

r.get('/', async (req,res)=> res.json(await m.list()))
r.post('/', async (req,res)=> res.json(await m.create({ title: req.body.title, date: req.body.date })))
r.put('/:id', async (req,res)=> res.json(await m.update(req.params.id, { title: req.body.title, date: req.body.date })))
r.delete('/:id', async (req,res)=> res.json(await m.remove(req.params.id)))

export default r
