import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth } from './firebase'

const initialForm = { name: '', email: '', password: '' }

function validate(form, mode) {
  const errors = {}
  if (mode === 'signup' && form.name.trim().length < 2) errors.name = 'Enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email address.'
  if (form.password.length < 6) errors.password = 'Password must be at least 6 characters.'
  return errors
}

export default function App() {
  const [mode, setMode] = useState('signup')
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => onAuthStateChanged(auth, setUser), [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: '' }))
    setMessage('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(form, mode)
    setErrors(nextErrors)
    setMessage('')
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    try {
      if (mode === 'signup') {
        const credential = await createUserWithEmailAndPassword(auth, form.email, form.password)
        await updateProfile(credential.user, { displayName: form.name.trim() })
        setMessage('Your FocusNest account is ready!')
      } else {
        await signInWithEmailAndPassword(auth, form.email, form.password)
        setMessage('Welcome back!')
      }
      setForm(initialForm)
    } catch (error) {
      const messages = {
        'auth/email-already-in-use': 'This email already has an account. Try signing in.',
        'auth/invalid-credential': 'Email or password is incorrect.',
        'auth/weak-password': 'Choose a stronger password (6+ characters).',
        'auth/network-request-failed': 'Network error. Check your internet connection.',
        'auth/invalid-api-key': 'Firebase setup is incomplete. Check your .env file.',
      }
      setMessage(messages[error.code] || error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSignOut() {
    await signOut(auth)
    setMessage('You have signed out successfully.')
    setMode('signin')
  }

  return (
    <main className="min-h-screen bg-[#0b1220] text-slate-100">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-300 text-slate-950">✦</span> focusnest</a>
        <span className="rounded-full border border-slate-700 px-4 py-2 text-xs text-slate-300">WEEK 14 • CLASS CHALLENGE</span>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-8 md:grid-cols-[1.05fr_.95fr] md:pt-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-200"><span className="h-2 w-2 rounded-full bg-cyan-300" /> A calmer way to get things done</div>
          <h1 className="max-w-xl text-5xl font-black leading-[1.08] tracking-tight md:text-7xl">Make space for your <span className="text-cyan-300">best focus.</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-400">A personal study corner that keeps your goals close and distractions far away. Sign in to enter your space.</p>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {['Plan better', 'Stay focused', 'Grow daily'].map((item, i) => <div key={item} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4"><div className="mb-3 text-xl">{['◷', '◎', '↗'][i]}</div><p className="text-sm font-semibold">{item}</p></div>)}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-700/80 bg-slate-900 p-6 shadow-2xl shadow-cyan-950/20 sm:p-9">
          {user ? (
            <div className="py-8">
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300 text-2xl text-slate-950">✓</div>
              <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">You are signed in</p>
              <h2 className="mt-3 text-3xl font-bold">Welcome, {user.displayName || user.email?.split('@')[0]}!</h2>
              <p className="mt-3 break-all text-slate-400">{user.email}</p>
              <div className="my-8 rounded-2xl border border-slate-700 bg-slate-950/70 p-5"><p className="text-sm text-slate-400">Your study space is ready.</p><p className="mt-2 font-semibold">One small step today. Big progress tomorrow.</p></div>
              <button onClick={handleSignOut} className="w-full rounded-xl bg-cyan-300 px-5 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-200">Sign out</button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-300">Your space awaits</p>
                <h2 className="mt-3 text-3xl font-bold">{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h2>
                <p className="mt-2 text-sm text-slate-400">{mode === 'signup' ? 'Start building a better study routine.' : 'Sign in and get back to your goals.'}</p>
              </div>
              <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-950 p-1">
                <button onClick={() => { setMode('signup'); setErrors({}); setMessage('') }} className={`rounded-lg py-2.5 text-sm font-semibold ${mode === 'signup' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>Create account</button>
                <button onClick={() => { setMode('signin'); setErrors({}); setMessage('') }} className={`rounded-lg py-2.5 text-sm font-semibold ${mode === 'signin' ? 'bg-slate-700 text-white' : 'text-slate-400'}`}>Sign in</button>
              </div>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'signup' && <Field label="Your name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="e.g. Alex Morgan" />}
                <Field label="Email address" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
                <Field label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="At least 6 characters" />
                {message && <p role="status" className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-sm text-cyan-100">{message}</p>}
                <button disabled={loading} className="mt-2 w-full rounded-xl bg-cyan-300 px-5 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60">{loading ? 'Please wait...' : mode === 'signup' ? 'Create my free account →' : 'Sign in to FocusNest →'}</button>
              </form>
              <p className="mt-6 text-center text-xs leading-5 text-slate-500">Secure email & password authentication powered by Firebase.</p>
            </>
          )}
        </div>
      </section>
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">© 2026 FocusNest · Built with React, Vite, Tailwind CSS & Firebase</footer>
    </main>
  )
}

function Field({ label, name, type = 'text', value, onChange, error, placeholder }) {
  return <div>
    <label htmlFor={name} className="mb-2 block text-sm font-medium text-slate-300">{label}</label>
    <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} aria-invalid={Boolean(error)} className={`w-full rounded-xl border bg-slate-950 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300 ${error ? 'border-rose-400' : 'border-slate-700'}`} />
    {error && <p className="mt-1.5 text-xs text-rose-300">{error}</p>}
  </div>
}