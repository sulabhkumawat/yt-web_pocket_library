import { useState } from 'react'
import { BookMarked } from 'lucide-react'
import { supabase } from '../lib/supabase'

const inputStyle = {
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#f0f0f8',
}

export default function AuthForm() {
  const [mode, setMode] = useState('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setMessage(null)

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
    } else {
      if (!name.trim()) { setError('Please enter your name.'); setLoading(false); return }
      const { error } = await supabase.auth.signUp({ email, password, options: { data: { name: name.trim() } } })
      if (error) setError(error.message)
      else setMessage('Check your email to confirm your account.')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#07070d] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
            <BookMarked size={16} />
          </div>
          <div>
            <p className="font-bold text-lg">LinkVault</p>
            <p className="text-xs text-zinc-500">your personal library</p>
          </div>
        </div>

        <div
          className="flex rounded-xl overflow-hidden mb-6"
          style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          {['login', 'signup'].map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setError(null); setMessage(null) }}
              className="flex-1 py-2.5 text-sm font-medium transition"
              style={mode === m ? { background: '#4f46e5', color: 'white' } : { color: '#71717a' }}
            >
              {m === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {error && (
            <p
              className="text-sm text-red-400 px-3 py-2 rounded-lg"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              {error}
            </p>
          )}
          {message && (
            <p
              className="text-sm text-green-400 px-3 py-2 rounded-lg"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)' }}
            >
              {message}
            </p>
          )}

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold mb-1.5 text-zinc-400">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Rishab"
                required={mode === 'signup'}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all"
                style={inputStyle}
                onFocus={e => {
                  e.target.style.borderColor = 'rgba(99,102,241,0.5)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.target.style.boxShadow = 'none'
                }}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1.5 text-zinc-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={inputStyle}
              onFocus={e => {
                e.target.style.borderColor = 'rgba(99,102,241,0.5)'
                e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5 text-zinc-400">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={inputStyle}
              onFocus={e => {
                e.target.style.borderColor = 'rgba(99,102,241,0.5)'
                e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'
              }}
              onBlur={e => {
                e.target.style.borderColor = 'rgba(255,255,255,0.08)'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 disabled:opacity-40 transition mt-1"
            style={{ background: '#4f46e5', color: 'white' }}
          >
            {loading ? 'Loading...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>

        </form>
      </div>
    </div>
  )
}
