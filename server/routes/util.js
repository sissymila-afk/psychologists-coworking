import { query } from '../db.js'

export function crud(table, idField='id'){
  return {
    async list(){ const { rows } = await query(`SELECT * FROM ${table} ORDER BY 1 DESC`); return rows },
    async get(id){ const { rows } = await query(`SELECT * FROM ${table} WHERE ${idField}=$1`, [id]); return rows[0] },
    async create(fields){
      const keys = Object.keys(fields)
      const vals = Object.values(fields)
      const idx = keys.map((_,i)=>`$${i+1}`).join(',')
      const { rows } = await query(`INSERT INTO ${table} (${keys.join(',')}) VALUES (${idx}) RETURNING *`, vals)
      return rows[0]
    },
    async update(id, patch){
      const keys = Object.keys(patch)
      const set = keys.map((k,i)=>`${k}=$${i+1}`).join(',')
      const { rows } = await query(`UPDATE ${table} SET ${set} WHERE ${idField}=$${keys.length+1} RETURNING *`, [...Object.values(patch), id])
      return rows[0]
    },
    async remove(id){ await query(`DELETE FROM ${table} WHERE ${idField}=$1`, [id]); return { ok: true } },
  }
}
