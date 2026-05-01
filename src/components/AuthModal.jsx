import React, { useState } from 'react'
import Modal from './Modal'
import Spinner from './Spinner'
import { signInWithGoogle, signInWithEmail, signOut } from '../lib/supabase'
import { LogIn, Mail, Chrome, LogOut } from 'lucide-react'

export default function AuthModal({ open, onClose, user }) {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')

  async function handleGoogle() {
    setLoading(true); setError('')
    try { await signInWithGoogle() }
    catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  async function handleEmail(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try { await signInWithEmail(email, password); onClose() }
    catch (e) { setError(e.message) }
    finally { setLoading(false) }
  }

  async function handleSignOut() {
    await signOut(); onClose()
  }

  if (user) {
    return (
      <Modal open={open} onClose={onClose} title="Account" size="sm">
        <div className="text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-parchment-200 dark:bg-charcoal-700 flex items-center justify-center mx-auto text-2xl font-serif text-charcoal-600 dark:text-parchment-300">
            {user.email?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-charcoal-800 dark:text-parchment-100 text-sm">{user.email}</p>
            <p className="text-xs text-charcoal-400 mt-0.5">Signed in</p>
          </div>
          <button onClick={handleSignOut} className="btn-ghost w-full gap-2">
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <Modal open={open} onClose={onClose} title="Sign In" size="sm">
      <div className="space-y-4">
        <p className="text-sm text-charcoal-500 dark:text-charcoal-400 -mt-2">
          Sign in to access editor mode.
        </p>

        {/* Google */}
        <button onClick={handleGoogle} disabled={loading}
          className="btn-ghost w-full gap-2 py-3 justify-center">
          {loading ? <Spinner size={16} /> : <Chrome size={16} />}
          Continue with Google
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-parchment-200 dark:bg-charcoal-700" />
          <span className="text-xs text-charcoal-400">or</span>
          <div className="flex-1 h-px bg-parchment-200 dark:bg-charcoal-700" />
        </div>

        {/* Email */}
        <form onSubmit={handleEmail} className="space-y-3">
          <input className="input" type="email" placeholder="Email" value={email}
            onChange={e => setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password" value={password}
            onChange={e => setPassword(e.target.value)} required />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full gap-2">
            {loading ? <Spinner size={15} /> : <LogIn size={15} />}
            Sign in with Email
          </button>
        </form>
      </div>
    </Modal>
  )
}
