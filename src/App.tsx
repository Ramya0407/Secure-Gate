import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { auth, type Profile } from './auth'

const paths: Record<string, ReactNode> = {
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  hide: <><path d="m3 3 18 18M10 6a12 12 0 0 1 12 6 15 15 0 0 1-4 4M6 7a15 15 0 0 0-4 5s3.5 6 10 6c1 0 2-.1 3-.4"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  back: <path d="M20 12H5m6 6-6-6 6-6"/>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/></>,
  key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-4 4 3 3m-6 0 2 2"/></>,
  computer: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>,
  logout: <><path d="M11 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6m1-8h9m-4-4 4 4-4 4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Artwork() {
  const traces = ['M13 112h92l22 22h52', 'M37 169h84l27-27h36', 'M9 228h92l31-31h49', 'M75 265h65l32-32h28', 'M562 106h-76l-31 31h-55', 'M538 168h-81l-22-22h-36', 'M570 226h-88l-35-35h-49', 'M509 266h-65l-30-30h-34']
  const points = [[13,112],[37,169],[9,228],[75,265],[562,106],[538,168],[570,226],[509,266]]
  return <svg aria-hidden="true" viewBox="0 0 580 350" className="mx-auto w-full max-w-[585px] overflow-visible">
    <defs>
      <linearGradient id="edge" x1="0" x2="1" y1=".15" y2=".85" gradientUnits="objectBoundingBox"><stop stopColor="#51d0ff"/><stop offset=".48" stopColor="#6582ff"/><stop offset="1" stopColor="#b064ff"/></linearGradient>
      <linearGradient id="inside" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#142b52"/><stop offset=".53" stopColor="#111c3d"/><stop offset="1" stopColor="#231747"/></linearGradient>
      <radialGradient id="aura"><stop stopColor="#2e48a8" stopOpacity=".45"/><stop offset="1" stopColor="#172c71" stopOpacity="0"/></radialGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <path id="crest" d="M290 58c24 17 57 27 88 32v66c0 56-31 89-88 117-57-28-88-61-88-117V90c31-5 64-15 88-32Z"/>
    </defs>
    <ellipse cx="290" cy="172" rx="266" ry="171" fill="url(#aura)"/>
    <g fill="none" stroke="#536fb9"><circle cx="290" cy="164" r="155" opacity=".22"/><circle cx="290" cy="164" r="137" opacity=".5" strokeDasharray="2 7"/><circle cx="290" cy="164" r="119" opacity=".42"/><path d="M290 0v330M94 164h392" opacity=".22" strokeDasharray="3 7"/></g>
    <g fill="none" stroke="url(#edge)" strokeOpacity=".48">{traces.map(d => <path key={d} d={d}/>)}</g>
    {points.map(([x,y],i) => <circle key={x} cx={x} cy={y} r={i % 2 ? 2.5 : 3} fill={i<4 ? '#60bfff' : '#a685ff'} filter="url(#glow)"/>)}
    <g fill="#7b9cf5"><circle cx="160" cy="62" r="2"/><circle cx="414" cy="64" r="2"/><circle cx="124" cy="285" r="1.4"/><circle cx="466" cy="282" r="1.4"/><circle cx="290" cy="319" r="2.5" filter="url(#glow)"/></g>
    <use href="#crest" fill="none" stroke="url(#edge)" strokeWidth="11" opacity=".55" filter="url(#blur)"/>
    <use href="#crest" fill="url(#inside)" stroke="url(#edge)" strokeWidth="2.5"/>
    <use href="#crest" transform="translate(35 19) scale(.88)" fill="none" stroke="url(#edge)" strokeOpacity=".38"/>
    <path d="M290 76v177m-70-94h140" stroke="#789bff" strokeOpacity=".13" strokeDasharray="3 6"/>
    <circle cx="290" cy="162" r="52" fill="#162953" stroke="#6c81ff" strokeOpacity=".31"/>
    <circle cx="290" cy="162" r="43" fill="none" stroke="#6c81ff" strokeOpacity=".21"/>
    <g fill="none" stroke="url(#edge)" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)">
      <rect x="269" y="151" width="42" height="32" rx="7"/><path d="M277 151v-8a13 13 0 0 1 26 0v8m-13 16v6"/><circle cx="290" cy="165" r="1.5"/>
    </g>
  </svg>
}

type View = 'login' | 'register' | 'forgot' | 'otp' | 'dashboard' | 'settings'
type Errors = Record<string, string>
const textButton = 'inline-flex min-h-11 items-center font-semibold text-[#a8b2ff] hover:text-white'
const card = 'rounded-[24px] border border-[#26324b] bg-[#10182b] shadow-[0_22px_72px_#03071080]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#354365] px-4 text-sm font-semibold text-[#dce3ff] hover:bg-[#202c48]'
const emailOk = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
const passwordScore = (value: string) => value ? Number(value.length >= 8) + Number(/[A-Z]/.test(value)) + Number(/[a-z]/.test(value)) + Number(/\d|[^a-zA-Z0-9]/.test(value)) : 0
const strongEnough = (value: string) => value.length >= 8 && passwordScore(value) >= 3

function Field({ name, label, placeholder, icon, value, update, error, password = false, autoComplete, type = 'text', describedBy }: { name: string; label: string; placeholder: string; icon: string; value: string; update: (value: string) => void; error?: string; password?: boolean; autoComplete?: string; type?: string; describedBy?: string }) {
  const [show, setShow] = useState(false)
  return <div className="space-y-2">
    <label htmlFor={name} className="block text-sm font-semibold text-[#e7ecfa]">{label}</label>
    <div className={`flex min-h-[50px] items-center gap-3 rounded-[10px] border bg-[#0b1325] px-3.5 text-[#95a4c3] focus-within:border-[#879aff] ${error ? 'border-rose-400' : 'border-[#293650]'}`}>
      <Icon name={icon} size={18}/>
      <input id={name} name={name} type={password && !show ? 'password' : type} autoComplete={autoComplete} placeholder={placeholder} value={value} onChange={e => update(e.target.value)} aria-invalid={!!error} aria-describedby={[error && `${name}-error`, describedBy].filter(Boolean).join(' ') || undefined} className="min-h-12 min-w-0 flex-1 bg-transparent text-sm text-white outline-none! placeholder:text-[#8593af]"/>
      {password && <button type="button" onClick={() => setShow(!show)} aria-label={`${show ? 'Hide' : 'Show'} ${label.toLowerCase()}`} className="-mr-2 grid size-11 place-items-center rounded-md hover:text-white"><Icon name={show ? 'hide' : 'eye'} size={18}/></button>}
    </div>
    {error && <p id={`${name}-error`} className="text-sm text-rose-300">{error}</p>}
  </div>
}

function Primary({ children, busy }: { children: ReactNode; busy: boolean }) {
  return <button type="submit" disabled={busy} className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-linear-to-r from-[#354cce] to-[#663ccd] px-4 text-sm font-bold text-white shadow-[0_6px_22px_#543fe741] hover:brightness-115 disabled:cursor-wait disabled:opacity-80">{busy ? <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true"/>Please wait…</> : children}</button>
}

function Strength({ value }: { value: string }) {
  const score = passwordScore(value)
  return <div id="strength" aria-live="polite">
    <div className="mb-2 flex gap-1.5" aria-hidden="true">{[1,2,3,4].map(i => <span key={i} className={`h-1 flex-1 rounded-full ${value && score >= i ? (strongEnough(value) ? 'bg-emerald-400' : 'bg-amber-400') : 'bg-[#2b3855]'}`}/>)}</div>
    <p className="text-sm leading-relaxed text-[#a7b4cf]">{value ? `${strongEnough(value) ? (score === 4 ? 'Strong' : 'Good') : 'Weak'} · ` : ''}Use at least 8 characters and a mix of letters, numbers or symbols.</p>
  </div>
}

const authCopy = {
  login: ['lock', 'Welcome back', 'Sign in to access your SecureGate account.'],
  register: ['user', 'Create your account', 'Set up your SecureGate account in a few steps.'],
  otp: ['shield', 'Verify your identity', 'Enter the six-digit verification code to continue.'],
  forgot: ['key', 'Reset your password', 'Enter your account email to request a reset link.'],
}

export default function App() {
  const [view, setView] = useState<View>('login')
  const [values, setValues] = useState<Record<string,string>>({})
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [resending, setResending] = useState(false)
  const [remember, setRemember] = useState(false)
  const [message, setMessage] = useState('')
  const [failure, setFailure] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [challenge, setChallenge] = useState('')
  const [destination, setDestination] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const firstRender = useRef(true)
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return }
    heading.current?.focus()
  }, [view])
  useEffect(() => {
    if (auth.demo) return
    let active = true
    auth.session().then(user => { if (active && user) { setProfile(user); setView(v => v === 'login' ? 'dashboard' : v) } }).catch(() => {})
    return () => { active = false }
  }, [])

  function go(next: View) {
    setValues({}); setErrors({}); setFailure(''); setMessage(''); setView(next)
  }
  function change(name: string, value: string) {
    setValues(v => ({ ...v, [name]: value }))
    setErrors(e => ({ ...e, [name]: '', ...(name === 'password' ? { confirm: '' } : {}) }))
    setFailure(''); setMessage('')
  }
  function navigation(next: View, label: string, className = textButton) {
    return <a className={className} href={`#${next}`} onClick={event => { event.preventDefault(); if (!busy && !resending) go(next) }}>{label}</a>
  }
  function startChallenge(result: { challengeId: string; destination: string }) {
    setChallenge(result.challengeId); setDestination(result.destination); go('otp')
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = (values.email ?? '').trim(), name = (values.name ?? '').trim(), password = values.password ?? '', current = values.current ?? '', code = values.code ?? ''
    const next: Errors = {}
    if (['login','register','forgot'].includes(view) && !emailOk(email)) next.email = 'Enter a valid email address.'
    if (view === 'login' && !password) next.password = 'Enter your password.'
    if (view === 'register' && name.length < 2) next.name = 'Enter your full name.'
    if (view === 'register' || view === 'settings') {
      if (!strongEnough(password)) next.password = 'Choose a password that meets the requirements.'
      if (!values.confirm || values.confirm !== password) next.confirm = 'Passwords must match.'
    }
    if (view === 'settings' && !current) next.current = 'Enter your current password.'
    if (view === 'otp' && !/^\d{6}$/.test(code)) next.code = 'Enter all six digits.'
    setErrors(next); setFailure(''); setMessage('')
    if (Object.keys(next).length) { form.querySelector<HTMLElement>(`#${Object.keys(next)[0]}`)?.focus(); return }
    setBusy(true)
    try {
      if (view === 'login') {
        const result = await auth.login({ email, password, remember })
        if ('challengeId' in result) startChallenge(result)
        else { setProfile(result.profile); go('dashboard') }
      } else if (view === 'register') {
        const result = await auth.register({ name, email, password })
        if ('challengeId' in result) startChallenge(result)
        else { setProfile(result.profile); go('dashboard') }
      } else if (view === 'otp') {
        setProfile(await auth.verify({ challengeId: challenge, code })); setChallenge(''); go('dashboard')
      } else if (view === 'forgot') {
        await auth.forgot({ email })
        setMessage(auth.demo ? 'Reset request simulated. No email was sent.' : 'If an account exists for that email, you’ll receive a reset link.')
      } else if (view === 'settings') {
        await auth.changePassword({ currentPassword: current, newPassword: password })
        setValues({}); setMessage(auth.demo ? 'Password change simulated. No password was stored.' : 'Your password has been updated.')
      }
    } catch (error) { setFailure(error instanceof Error ? error.message : 'Something went wrong. Please try again.') }
    finally { setBusy(false) }
  }
  async function resend() {
    setResending(true); setFailure(''); setMessage('')
    try { await auth.resend({ challengeId: challenge }); setMessage(auth.demo ? 'Demo code refreshed: 123456.' : 'A new verification code was sent.') }
    catch (error) { setFailure(error instanceof Error ? error.message : 'Could not resend the code.') }
    finally { setResending(false) }
  }
  async function logout() {
    setBusy(true); setFailure('')
    try { await auth.logout(); setProfile(null); setRemember(false); go('login') }
    catch (error) { setFailure(error instanceof Error ? error.message : 'Could not sign out.') }
    finally { setBusy(false) }
  }
  function field(name: string, label: string, placeholder: string, icon: string, autoComplete: string, password = false) {
    return <Field key={`${view}-${name}`} name={name} label={label} placeholder={placeholder} icon={icon} autoComplete={autoComplete} password={password} type={name === 'email' ? 'email' : 'text'} value={values[name] ?? ''} update={value => change(name, value)} error={errors[name]} describedBy={name === 'password' && (view === 'register' || view === 'settings') ? 'strength' : undefined}/>
  }
  const feedback = <>{failure && <p role="alert" className="rounded-lg border border-rose-400/35 bg-rose-950/40 px-3 py-2 text-sm text-rose-200">{failure}</p>}{message && <p role="status" className="rounded-lg border border-emerald-400/30 bg-emerald-950/40 px-3 py-2 text-sm text-emerald-200">{message}</p>}</>
  const privateView = view === 'dashboard' || view === 'settings'
  const copy = privateView ? authCopy.login : authCopy[view]
  return <div className="flex min-h-svh flex-col bg-[#090f20] text-[#f3f5ff]">
    <header className="border-b border-[#222e46] bg-[#0b1224]">
      <div className="mx-auto flex min-h-[76px] max-w-[1376px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 sm:px-10 lg:px-12">
        <a href={profile ? '#dashboard' : '#login'} onClick={event => { event.preventDefault(); if (!busy && !resending) go(profile ? 'dashboard' : 'login') }} className="inline-flex min-h-11 items-center gap-3 rounded-md">
          <span className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-[#4864ec] to-[#794ae8] shadow-[0_0_20px_#5958fa38]"><Icon name="shield" size={23}/></span>
          <span className="text-[21px] font-bold tracking-[-.045em]">Secure<span className="text-[#a4aaff]">Gate</span></span>
        </a>
        {privateView ? <nav aria-label="Account" className="flex flex-wrap items-center gap-x-4 text-sm sm:gap-x-6">
          {(['dashboard','settings'] as const).map((item,i) => <a key={item} href={`#${item}`} aria-current={view === item ? 'page' : undefined} onClick={event => { event.preventDefault(); if (!busy) go(item) }} className={`${textButton} ${view === item ? 'underline underline-offset-6' : ''}`}>{['Dashboard','Security settings'][i]}</a>)}
          <button className={secondary} onClick={logout} disabled={busy}><Icon name="logout" size={16}/>Log out</button>
        </nav> : <span className="inline-flex items-center gap-2 rounded-full border border-[#253756] bg-[#101c33] px-3 py-1.5 text-xs font-semibold text-[#b8c8ea]"><span className="size-1.5 rounded-full bg-[#63e5b0] shadow-[0_0_9px_#63e5b070]"/>{auth.demo ? 'Demo workspace' : 'Account portal'}</span>}
      </div>
    </header>
    {privateView && profile ? <main className="mx-auto w-full max-w-[1152px] flex-1 px-5 py-12 sm:px-10 lg:py-18">
      <p className="mb-3 text-xs font-bold tracking-[.2em] text-[#a4afff] uppercase">Account workspace</p>
      <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold tracking-tight sm:text-[44px]">{view === 'dashboard' ? `Welcome, ${profile.name}` : 'Security settings'}</h1>
      <p className="mt-3 mb-8 text-[#aebbd4]">{view === 'dashboard' ? 'View your profile and review your account security.' : 'Manage your password and review how you’re signed in.'}</p>
      {view === 'dashboard' ? <>
        {feedback}
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <Panel icon="user" title="Profile details">
            <dl className="space-y-4 text-sm">{[['Full name',profile.name],['Email address',profile.email]].map(([label,value]) => <div key={label} className="border-b border-[#28344d] pb-3"><dt className="text-[#a7b4cf]">{label}</dt><dd className="mt-1 font-semibold break-all">{value}</dd></div>)}</dl>
          </Panel>
          <Panel icon="shield" title="Account security">
            <p className="mb-4 text-sm text-[#a7b4cf]">Two-factor authentication</p><Status enabled={profile.twoFactorEnabled}/>
            <div className="mt-4">{navigation('settings','Manage security settings')}</div>
          </Panel>
        </div>
      </> : <div className="grid items-start gap-5 md:grid-cols-2">
        <Panel icon="key" title="Change password">
          <form noValidate onSubmit={submit} className="space-y-4">
            {field('current','Current password','Enter current password','lock','current-password',true)}
            {field('password','New password','Enter new password','lock','new-password',true)}
            <Strength value={values.password ?? ''}/>
            {field('confirm','Confirm password','Repeat new password','lock','new-password',true)}
            {feedback}<Primary busy={busy}>Update password <Icon name="arrow" size={17}/></Primary>
          </form>
        </Panel>
        <div className="grid gap-5">
          <Panel icon="shield" title="Two-factor authentication"><Status enabled={profile.twoFactorEnabled}/><p className="mt-3 text-sm text-[#a7b4cf]">{profile.twoFactorEnabled ? 'A verification code is required when you sign in.' : 'This account does not require a second verification step.'}</p></Panel>
          <Panel icon="computer" title="Active sessions">
            {profile.sessions.length ? <ul className="divide-y divide-[#28344d]">{profile.sessions.map(session => <li key={session.id} className="py-3 first:pt-0 last:pb-0"><p className="text-sm font-semibold">{session.device} {session.current && <span className="ml-2 rounded-full bg-[#183a39] px-2 py-0.5 text-xs text-[#a2efd1]">Current</span>}</p><p className="mt-1 text-sm text-[#a7b4cf]">Signed in {new Date(session.signedInAt).toLocaleString()}</p></li>)}</ul> : <p className="text-sm text-[#a7b4cf]">No session details available.</p>}
          </Panel>
        </div>
      </div>}
    </main> : <main className="relative isolate flex flex-1 items-center overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_28%_36%,#15254d_0%,transparent_49%),radial-gradient(ellipse_at_89%_85%,#191438_0%,transparent_40%)]"/>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#7998e018_1px,transparent_1px),linear-gradient(to_bottom,#7998e018_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_at_28%_43%,black,transparent_68%)]"/>
      <div className="mx-auto grid w-full max-w-[1296px] items-center gap-9 px-5 py-10 sm:px-10 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.18fr_1fr] lg:gap-[76px] lg:px-[72px] lg:py-[52px]">
        <section aria-label="About SecureGate" className="hidden text-center md:block">
          <Artwork/>
          <div className="-mt-2">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#40588d] bg-[#17284a] px-3.5 py-1.5 text-xs font-bold tracking-[.14em] text-[#bacaff] uppercase"><Icon name="shield" size={14}/> Identity &amp; access security</p>
            <h2 className="text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.04] font-extrabold tracking-[-.058em]">Your identity.<br/><span className="bg-linear-to-r from-[#7fbdff] via-[#8a9dff] to-[#bd8bff] bg-clip-text text-transparent">Protected.</span></h2>
            <p className="mx-auto mt-5 max-w-[360px] text-base leading-[1.65] text-[#aebbd4]">Sign in, verify your identity, and manage your account security in one place.</p>
          </div>
        </section>
        <section className={`${card} mx-auto w-full max-w-[466px] px-5 py-7 sm:px-9 sm:py-9`} aria-labelledby="auth-title">
          <div className="mb-6">
            <span className="mb-5 grid size-[53px] place-items-center rounded-[14px] border border-[#404882] bg-linear-to-br from-[#24376c] to-[#27204d] text-[#b1baff]"><Icon name={copy[0]} size={25}/></span>
            <h1 id="auth-title" ref={heading} tabIndex={-1} className="text-[32px] leading-tight font-bold tracking-[-.045em]">{copy[1]}</h1>
            <p className="mt-2 text-sm leading-relaxed text-[#aebbd4]">{copy[2]}</p>
          </div>
          <form noValidate onSubmit={submit} className="space-y-[17px]">
            {view === 'register' && field('name','Full name','Enter your full name','user','name')}
            {view !== 'otp' && field('email','Email address','you@example.com','mail','email')}
            {(view === 'login' || view === 'register') && field('password','Password',view === 'login' ? 'Enter your password' : 'Create a password','lock',view === 'login' ? 'current-password' : 'new-password',true)}
            {view === 'register' && <><Strength value={values.password ?? ''}/>{field('confirm','Confirm password','Re-enter your password','lock','new-password',true)}</>}
            {view === 'login' && <div className="-my-1 flex flex-wrap items-center justify-between gap-x-3 text-sm">
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 text-[#b9c5dd]"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="size-[17px] cursor-pointer appearance-none rounded border border-[#67779d] bg-[#0b1325] checked:border-[#8b9cff] checked:bg-[#8b9cff] checked:after:block checked:after:text-center checked:after:text-xs checked:after:font-black checked:after:text-[#0b1325] checked:after:content-['✓']"/>Remember me</label>
              {navigation('forgot','Forgot password?')}
            </div>}
            {view === 'otp' && <div className="space-y-2">
              <label htmlFor="code" className="block text-sm font-semibold">Verification code</label>
              <div className="relative rounded-xl focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#8c9cff]">
                <div className="grid grid-cols-6 gap-1.5 sm:gap-2" aria-hidden="true">{Array.from({length:6},(_,i) => <span key={i} className={`grid h-12 place-items-center rounded-lg border bg-[#0b1325] text-lg font-bold ${errors.code ? 'border-rose-400' : 'border-[#374768]'}`}>{values.code?.[i] || '·'}</span>)}</div>
                <input id="code" autoComplete="one-time-code" inputMode="numeric" value={values.code ?? ''} onChange={e => change('code',e.target.value.replace(/\D/g,'').slice(0,6))} aria-invalid={!!errors.code} aria-describedby={errors.code ? 'code-error' : 'code-hint'} className="absolute inset-0 w-full cursor-text opacity-0"/>
              </div>
              {errors.code && <p id="code-error" className="text-sm text-rose-300">{errors.code}</p>}
              <p id="code-hint" className="text-sm text-[#aebbd4]">{auth.demo ? 'For this demo, use 123456.' : destination ? `Code sent to ${destination}.` : 'Check your configured verification channel.'}</p>
            </div>}
            {feedback}
            <Primary busy={busy}>{({login:'Sign in',register:'Create account',forgot:'Request reset link',otp:'Verify code'} as const)[privateView ? 'login' : view]} <Icon name="arrow" size={17}/></Primary>
          </form>
          <div className="mt-6 border-t border-[#29344c] pt-3 text-center text-sm text-[#aebbd4]">
            {view === 'login' ? <>Don’t have an account? {navigation('register','Create an account')}</> : view === 'otp' ? <div className="flex flex-wrap items-center justify-between gap-x-2">{navigation('login','Back to sign in')}<button type="button" onClick={resend} disabled={resending || busy} className={textButton}>{resending ? 'Resending…' : 'Resend code'}</button></div> : <>{view === 'register' && 'Already have an account? '}{navigation('login',view === 'forgot' ? 'Back to sign in' : 'Sign in')}</>}
          </div>
        </section>
      </div>
    </main>}
    <footer className="border-t border-[#222e46] bg-[#0b1224]">
      <div className="mx-auto flex min-h-[66px] max-w-[1376px] flex-wrap items-center justify-between gap-x-5 gap-y-2 px-5 py-3 text-sm text-[#a6b4cf] sm:px-10 lg:px-12">
        <span>© {new Date().getFullYear()} SecureGate</span>
        <span className="inline-flex items-center gap-2"><Icon name="lock" size={15}/>{auth.demo ? 'Demo only · Use sample credentials' : 'SecureGate account portal'}</span>
      </div>
    </footer>
  </div>
}

function Panel({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return <section className={`${card} p-5 sm:p-7`}><h2 className="mb-5 flex items-center gap-3 text-lg font-bold"><span className="grid size-9 place-items-center rounded-lg bg-[#25315a] text-[#bdc7ff]"><Icon name={icon} size={18}/></span>{title}</h2>{children}</section>
}

function Status({ enabled }: { enabled: boolean }) {
  return <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${enabled ? 'bg-[#183a39] text-[#a2efd1]' : 'bg-[#412f26] text-[#ffdda5]'}`}><Icon name={enabled ? 'check' : 'lock'} size={14}/>{enabled ? 'Enabled' : 'Not enabled'}</span>
}
