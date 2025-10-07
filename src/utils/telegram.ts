// Minimal Telegram WebApp integration (client-side only)
// Secure verification must be done on the server with your bot token.
export type TelegramUser = {
  id: number
  is_bot?: boolean
  first_name?: string
  last_name?: string
  username?: string
  language_code?: string
  photo_url?: string
  is_premium?: boolean
}

export function initTelegram(){
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tg = (window as any)?.Telegram?.WebApp
  if (!tg) return null
  try {
    tg.ready?.()
    tg.expand?.()
  } catch {}
  const user = tg.initDataUnsafe?.user as TelegramUser | undefined
  return user ?? null
}
