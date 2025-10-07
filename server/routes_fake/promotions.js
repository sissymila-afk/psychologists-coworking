import { Router } from 'express'
import { fake } from '../fakeDb.js'
const r = Router()

r.get('/', (req,res)=> res.json(fake.listPromotions()))
r.post('/', (req,res)=> res.json(fake.createPromotion({ title: req.body.title, text: req.body.text })))
r.put('/:id', (req,res)=> res.json(fake.updatePromotion(req.params.id, { title: req.body.title, text: req.body.text })))
r.delete('/:id', (req,res)=> res.json(fake.deletePromotion(req.params.id)))

export default r
