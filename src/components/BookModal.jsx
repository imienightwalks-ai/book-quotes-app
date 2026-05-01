import React, { useState, useEffect, useRef } from 'react'
import Modal from './Modal'
import Spinner from './Spinner'
import { searchBooks } from '../lib/googleBooks'
import { Search, BookOpen, Check } from 'lucide-react'

export default function BookModal({ open, onClose, onSave, initial }) {
  const [query, setQuery]         = useState('')
  const [results, setResults]     = useState([])
  const [selected, setSelected]   = useState(null)
  const [searching, setSearching] = useState(false)
  const [saving, setSaving]       = useState(false)
  const debounce = useRef(null)

  useEffect(() => {
    if (open && initial) {
      setQuery(initial.title || '')
      setSelected(initial)
    } else if (!open) {
      setQuery(''); setResults([]); setSelected(null)
    }
  }, [open, initial])

  useEffect(() => {
    clearTimeout(debounce.current)
    if (query.length < 2) { setResults([]); return }
    if (selected && selected.title === query) return
    debounce.current = setTimeout(async () => {
      setSearching(true)
      const r = await searchBooks(query)
      setResults(r)
      setSearching(false)
    }, 450)
    return () => clearTimeout(debounce.current)
  }, [query])

  function pick(book) {
    setSelected(book)
    setQuery(book.title)
    setResults([])
  }

  async function handleSave() {
    if (!selected && !query.trim()) return
    setSaving(true)
    await onSave(selected || { title: query.trim(), authors: '', cover: null, googleId: null })
    setSaving(false)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={initial ? 'Edit Book' : 'Add Book'} size="md">
      <div className="space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input
            className="input pl-9"
            placeholder="Type a book title…"
            value={query}
            onChange={e => { setQuery(e.target.value); setSelected(null) }}
            autoFocus
          />
          {searching && <Spinner size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400" />}
        </div>

        {/* Search results */}
        {results.length > 0 && (
          <div className="border border-parchment-200 dark:border-charcoal-700 rounded-xl overflow-hidden divide-y divide-parchment-100 dark:divide-charcoal-700 max-h-72 overflow-y-auto">
            {results.map(book => (
              <button key={book.googleId} onClick={() => pick(book)}
                className="w-full flex items-center gap-3 p-3 hover:bg-parchment-50 dark:hover:bg-charcoal-700 transition-colors text-left">
                {book.cover
                  ? <img src={book.cover} alt="" className="w-9 h-12 object-cover rounded-md flex-shrink-0" />
                  : <div className="w-9 h-12 bg-parchment-200 dark:bg-charcoal-600 rounded-md flex items-center justify-center flex-shrink-0">
                      <BookOpen size={14} className="text-charcoal-400" />
                    </div>
                }
                <div className="min-w-0">
                  <p className="text-sm font-medium text-charcoal-800 dark:text-parchment-100 truncate">{book.title}</p>
                  <p className="text-xs text-charcoal-400 truncate">{book.authors}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Selected preview */}
        {selected?.cover && (
          <div className="flex items-center gap-4 p-3 bg-parchment-50 dark:bg-charcoal-800/60 rounded-xl border border-parchment-200 dark:border-charcoal-700">
            <img src={selected.cover} alt="" className="w-14 h-20 object-cover rounded-lg shadow-md flex-shrink-0" />
            <div>
              <div className="flex items-center gap-1.5 text-xs text-amber-500 font-medium mb-1">
                <Check size={11} /> Cover found automatically
              </div>
              <p className="font-serif text-base font-medium text-charcoal-800 dark:text-parchment-100">{selected.title}</p>
              {selected.authors && <p className="text-xs text-charcoal-400 mt-0.5">{selected.authors}</p>}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-1">
          <button onClick={handleSave}
            disabled={(!query.trim() && !selected) || saving}
            className="btn-primary flex-1 disabled:opacity-40">
            {saving ? <Spinner size={15} /> : null}
            {initial ? 'Save Changes' : 'Add Book'}
          </button>
          <button onClick={onClose} className="btn-ghost">Cancel</button>
        </div>
      </div>
    </Modal>
  )
}
