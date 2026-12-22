export type Profile = {
  name: string
  email: string
  twoFactorEnabled: boolean
  sessions: { id: string; device: string; current: boolean; signedInAt: string }[]
}

type Challenge = { challengeId: string; destination: string }
type AuthResult = { profile: Profile } | Challenge
type Login = { email: string; password: string; remember: boolean }
type Registration = { name: string; email: string; password: string }
type Ticket = { challengeId: string }
type PasswordChange = { currentPassword: string; newPassword: string }

const base = (import.meta as ImportMeta & { env: { VITE_AUTH_API_URL?: string } }).env.VITE_AUTH_API_URL?.trim().replace(/\/$/, '')

const errors: Record<number, string> = {
  401: 'The credentials or verification code are incorrect.',
  403: 'This action isn’t available. Sign in again and retry.',
  409: 'That account could not be created. Try signing in instead.',
  410: 'This verification request has expired. Sign in again.',
  422: 'Check the information you entered and try again.',
  429: 'Too many attempts. Wait a moment and try again.',
}

async function request<T>(path: string, body?: object): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${base}${path}`, {
      method: body ? 'POST' : 'GET',
      credentials: 'include',
      cache: 'no-store',
      ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}),
    })
  } catch {
    throw new Error('Unable to reach SecureGate. Check your connection and try again.')
  }
  if (!response.ok) throw new Error(errors[response.status] ?? 'SecureGate couldn’t complete this request. Try again.')
  return response.status === 204 ? undefined as T : response.json() as Promise<T>
}

const wait = () => new Promise<void>(resolve => setTimeout(resolve, 450))
const demoCode = '123456'
let pending: { name: string; email: string; id: string } | undefined
let demoProfile: Profile | null = null
const demoNames = new Map<string, string>()

function demoChallenge(email: string, name?: string): Challenge {
  const displayName = name ?? demoNames.get(email.toLowerCase()) ?? (email.split('@')[0].split(/[._+-]/).filter(Boolean).map(piece => piece[0].toUpperCase() + piece.slice(1)).join(' ') || 'Demo user')
  pending = { name: displayName, email, id: 'preview-challenge' }
  return { challengeId: pending.id, destination: '' }
}

export const auth = {
  demo: !base,
  async login(data: Login): Promise<AuthResult> {
    if (base) return request('/login', data)
    await wait()
    return demoChallenge(data.email)
  },
  async register(data: Registration): Promise<AuthResult> {
    if (base) return request('/register', data)
    await wait()
    if (demoNames.has(data.email.toLowerCase())) throw new Error('That demo account already exists. Try signing in.')
    demoNames.set(data.email.toLowerCase(), data.name)
    return demoChallenge(data.email, data.name)
  },
  async verify(data: Ticket & { code: string }): Promise<Profile> {
    if (base) return request('/verify-otp', data)
    await wait()
    if (!pending || pending.id !== data.challengeId) throw new Error('This verification request has expired. Sign in again.')
    if (data.code !== demoCode) throw new Error('That verification code is incorrect. Try again.')
    demoProfile = { name: pending.name, email: pending.email, twoFactorEnabled: true, sessions: [{ id: 'preview', device: 'This browser', current: true, signedInAt: new Date().toISOString() }] }
    pending = undefined
    return demoProfile
  },
  async resend(data: Ticket): Promise<void> {
    if (base) { await request('/resend-otp', data); return }
    await wait()
    if (!pending || pending.id !== data.challengeId) throw new Error('This verification request has expired. Sign in again.')
  },
  async forgot(data: { email: string }): Promise<void> {
    if (base) { await request('/forgot-password', data); return }
    await wait()
  },
  async changePassword(data: PasswordChange): Promise<void> {
    if (base) { await request('/change-password', data); return }
    await wait()
    if (!demoProfile) throw new Error('Sign in again to continue.')
    if (data.currentPassword === data.newPassword) throw new Error('Choose a password different from the current one.')
  },
  async logout(): Promise<void> {
    if (base) { await request('/logout', {}); return }
    await wait()
    demoProfile = null
    pending = undefined
  },
  async session(): Promise<Profile | null> {
    if (!base) return demoProfile
    return request('/session')
  },
}
