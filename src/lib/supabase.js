import { createClient } from '@supabase/supabase-js'

const supabaseUrl  = import.meta.env.VITE_SUPABASE_URL
const supabaseKey  = import.meta.env.VITE_SUPABASE_ANON_KEY
export const EDITOR_EMAIL = import.meta.env.VITE_EDITOR_EMAIL

if (!supabaseUrl || !supabaseKey) {
  console.error('⚠️  Missing Supabase env vars. Check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseKey)

// ── Auth helpers ────────────────────────────────────────────

export async function signInWithGoogle() {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  })
  if (error) throw error
}

export async function signInWithEmail(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signUpWithEmail(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return data
}

export async function signOut() {
  await supabase.auth.signOut()
}

export function isEditor(user) {
  if (!user) return false
  return user.email === EDITOR_EMAIL
}
