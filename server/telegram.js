import crypto from 'crypto'

function hmacSHA256(key, data){
  return crypto.createHmac('sha256', key).update(data).digest()
}

export function verifyInitData(initData, botToken){
  if (!initData || typeof initData !== 'object') return null
  const { hash, ...fields } = initData
  if (!hash) return null
  const dataCheckString = Object.keys(fields)
    .sort()
    .map(k => `${k}=${typeof fields[k] === 'object' ? JSON.stringify(fields[k]) : String(fields[k])}`)
    .join('\n')
  const secretKey = hmacSHA256('WebAppData', botToken)
  const hex = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex')
  if (hex !== hash) return null
  return initData
}
