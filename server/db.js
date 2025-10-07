import pg from 'pg'
const { Pool } = pg

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  console.error('Missing env: DATABASE_URL')
}

export const pool = new Pool({ connectionString, max: 10, ssl: process.env.PGSSL === '1' ? { rejectUnauthorized: false } : undefined })

export async function query(text, params){
  const client = await pool.connect()
  try{
    return await client.query(text, params)
  } finally{
    client.release()
  }
}
