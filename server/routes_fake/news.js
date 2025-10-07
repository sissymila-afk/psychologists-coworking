import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listNews()))
r.post('/', (req,res)=> res.json(fake.createNews({ title: req.body.title, date: req.body.date })))
r.put('/:id', (req,res)=> res.json(fake.updateNews(req.params.id, { title: req.body.title, date: req.body.date })))
r.delete('/:id', (req,res)=> res.json(fake.deleteNews(req.params.id)))

export default r
