import { supabase } from './supabase'

// ── Books ───────────────────────────────────────────────────

export async function fetchBooks() {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createBook({ title, authors, cover, google_id }) {
  const { data, error } = await supabase
    .from('books')
    .insert([{ title, authors, cover, google_id }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateBook(id, changes) {
  const { data, error } = await supabase
    .from('books')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteBook(id) {
  // Quotes are cascade-deleted by the DB foreign key
  const { error } = await supabase.from('books').delete().eq('id', id)
  if (error) throw error
}

// ── Quotes ──────────────────────────────────────────────────

export async function fetchQuotes(bookId) {
  const { data, error } = await supabase
    .from('quotes')
    .select('*')
    .eq('book_id', bookId)
    .order('pinned', { ascending: false })
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function createQuote({ book_id, type, text, image_url, page, tags }) {
  const { data, error } = await supabase
    .from('quotes')
    .insert([{ book_id, type, text, image_url, page, tags: tags || [], pinned: false, favorite: false }])
    .select()
    .single()
  if (error) throw error
  return data
}

export async function updateQuote(id, changes) {
  const { data, error } = await supabase
    .from('quotes')
    .update(changes)
    .eq('id', id)
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deleteQuote(id) {
  const { error } = await supabase.from('quotes').delete().eq('id', id)
  if (error) throw error
}

// ── Storage (image uploads) ─────────────────────────────────

export async function uploadImage(file) {
  const ext  = file.name.split('.').pop()
  const path = `quotes/${Date.now()}.${ext}`
  const { error } = await supabase.storage.from('quote-images').upload(path, file)
  if (error) throw error
  const { data } = supabase.storage.from('quote-images').getPublicUrl(path)
  return data.publicUrl
}
