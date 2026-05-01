import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { Plus, BookOpen } from 'lucide-react'
import { useAuth } from './hooks/useAuth'
import Header from './components/Header'
import BookCard from './components/BookCard'
import BookView from './components/BookView'
import BookModal from './components/BookModal'
import AuthModal from './components/AuthModal'
import Spinner from './components/Spinner'
import { fetchBooks, createBook, updateBook, deleteBook,
         fetchQuotes, createQuote, updateQuote, deleteQuote } from './lib/db'

export default function App() {
  const { user, loading: authLoading, canEdit } = useAuth()

  const [books, setBooks]           = useState([])
  const [quotes, setQuotes]         = useState([])   // quotes for current book
  const [booksLoading, setBooksLoading] = useState(true)
  const [quotesLoading, setQuotesLoading] = useState(false)
  const [currentBook, setCurrentBook] = useState(null)
  const [bookModal, setBookModal]   = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [authModal, setAuthModal]   = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [darkMode, setDarkMode]     = useState(() => {
    const s = localStorage.getItem('jemico_dark')
    return s ? s === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('jemico_dark', String(darkMode))
  }, [darkMode])

  // Load books
  useEffect(() => {
    setBooksLoading(true)
    fetchBooks()
      .then(data => setBooks(data || []))
      .catch(console.error)
      .finally(() => setBooksLoading(false))
  }, [])

  // Load quotes when a book is opened
  useEffect(() => {
    if (!currentBook) { setQuotes([]); return }
    setQuotesLoading(true)
    fetchQuotes(currentBook.id)
      .then(data => setQuotes(data || []))
      .catch(console.error)
      .finally(() => setQuotesLoading(false))
  }, [currentBook])

  // ── Book actions ──────────────────────────────────────────
  async function handleSaveBook({ title, authors, cover, googleId }) {
    if (editingBook) {
      const updated = await updateBook(editingBook.id, { title, authors, cover, google_id: googleId })
      setBooks(bs => bs.map(b => b.id === editingBook.id ? { ...b, ...updated } : b))
      if (currentBook?.id === editingBook.id) setCurrentBook(c => ({ ...c, ...updated }))
    } else {
      const created = await createBook({ title, authors, cover, google_id: googleId })
      setBooks(bs => [{ ...created, quote_count: 0 }, ...bs])
    }
    setEditingBook(null)
  }

  async function handleDeleteBook(id) {
    if (!window.confirm('Delete this book and all its quotes?')) return
    await deleteBook(id)
    setBooks(bs => bs.filter(b => b.id !== id))
    if (currentBook?.id === id) setCurrentBook(null)
  }

  function openBook(book) {
    setCurrentBook(book)
    setSearchQuery('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // ── Quote actions ─────────────────────────────────────────
  async function handleAddQuote(data) {
    const q = await createQuote({ book_id: currentBook.id, ...data })
    setQuotes(qs => [q, ...qs])
    setBooks(bs => bs.map(b => b.id === currentBook.id
      ? { ...b, quote_count: (b.quote_count || 0) + 1 } : b))
  }

  async function handleEditQuote(id, changes) {
    const updated = await updateQuote(id, changes)
    setQuotes(qs => qs.map(q => q.id === id ? updated : q))
  }

  async function handleDeleteQuote(id) {
    if (!window.confirm('Delete this quote?')) return
    await deleteQuote(id)
    setQuotes(qs => qs.filter(q => q.id !== id))
    setBooks(bs => bs.map(b => b.id === currentBook.id
      ? { ...b, quote_count: Math.max(0,(b.quote_count||1)-1) } : b))
  }

  async function handleFavorite(id) {
    const q = quotes.find(x => x.id === id)
    const updated = await updateQuote(id, { favorite: !q.favorite })
    setQuotes(qs => qs.map(x => x.id === id ? updated : x))
  }

  async function handlePin(id) {
    const q = quotes.find(x => x.id === id)
    const updated = await updateQuote(id, { pinned: !q.pinned })
    setQuotes(qs => qs.map(x => x.id === id ? updated : x))
  }

  // ── Filtered books ─────────────────────────────────────────
  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) return books
    const s = searchQuery.toLowerCase()
    return books.filter(b =>
      b.title.toLowerCase().includes(s) ||
      (b.authors||'').toLowerCase().includes(s)
    )
  }, [books, searchQuery])

  const stats = {
    books: books.length,
    quotes: books.reduce((a, b) => a + (b.quote_count || 0), 0),
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-parchment-100 dark:bg-charcoal-900">
        <Spinner size={28} className="text-charcoal-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Header user={user} canEdit={canEdit} darkMode={darkMode} setDarkMode={setDarkMode}
        onAuthClick={() => setAuthModal(true)} stats={stats}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {currentBook ? (
          <BookView
            book={currentBook}
            quotes={quotes}
            loading={quotesLoading}
            canEdit={canEdit}
            onBack={() => setCurrentBook(null)}
            onAddQuote={handleAddQuote}
            onEditQuote={handleEditQuote}
            onDeleteQuote={handleDeleteQuote}
            onFavorite={handleFavorite}
            onPin={handlePin}
            searchQuery={searchQuery}
          />
        ) : (
          <>
            {/* Hero */}
            <div className="mb-10 sm:mb-14">
              <p className="section-label mb-2">Personal Collection</p>
              <h2 className="font-serif text-3xl sm:text-5xl font-light text-charcoal-800 dark:text-parchment-100 leading-tight mb-3">
                Book Quotes<br />
                <em className="text-charcoal-400 dark:text-charcoal-500">Library</em>
              </h2>
              <p className="text-sm text-charcoal-400 dark:text-charcoal-500 font-sans max-w-sm leading-relaxed">
                A quiet place to collect words that moved you. Every book, every quote — remembered.
              </p>
            </div>

            {/* Stats */}
            {books.length > 0 && (
              <div className="flex items-center gap-8 mb-8 pb-6 border-b border-parchment-200/80 dark:border-charcoal-700/60">
                {[{label:'Books',val:stats.books},{label:'Quotes',val:stats.quotes}].map(({label,val})=>(
                  <div key={label}>
                    <p className="text-2xl font-serif font-medium text-charcoal-800 dark:text-parchment-100">{val}</p>
                    <p className="text-xs text-charcoal-400 dark:text-charcoal-500 font-sans">{label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Grid */}
            {booksLoading ? (
              <div className="flex justify-center py-20"><Spinner size={24} className="text-charcoal-400" /></div>
            ) : books.length === 0 ? (
              <div className="text-center py-24">
                <BookOpen size={36} className="mx-auto text-charcoal-200 dark:text-charcoal-700 mb-4" strokeWidth={1} />
                <p className="font-serif text-2xl italic text-charcoal-300 dark:text-charcoal-600 mb-2">
                  {canEdit ? 'Add your first book' : 'The library is empty'}
                </p>
                {canEdit && (
                  <button onClick={() => setBookModal(true)} className="btn-primary mt-4">
                    <Plus size={14} /> Add Book
                  </button>
                )}
                {!canEdit && (
                  <p className="text-sm text-charcoal-400 mt-2">Come back soon.</p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
                {filteredBooks.map(book => (
                  <BookCard key={book.id} book={book} canEdit={canEdit}
                    onClick={() => openBook(book)}
                    onEdit={() => { setEditingBook(book); setBookModal(true) }}
                    onDelete={() => handleDeleteBook(book.id)} />
                ))}
                {canEdit && (
                  <button onClick={() => { setEditingBook(null); setBookModal(true) }}
                    className="flex flex-col items-center justify-center aspect-[3/4]
                               border-2 border-dashed border-parchment-300 dark:border-charcoal-700
                               rounded-xl text-charcoal-300 dark:text-charcoal-600
                               hover:border-charcoal-400 dark:hover:border-charcoal-500
                               hover:text-charcoal-400 dark:hover:text-charcoal-500
                               transition-all group">
                    <Plus size={20} className="mb-2 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-sans font-medium">Add book</span>
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="text-center py-10 text-xs text-charcoal-300 dark:text-charcoal-600 font-sans tracking-wide">
        <em className="font-serif text-charcoal-400 dark:text-charcoal-500">Created by Jemico</em>
        <span className="mx-2">·</span>Book Quotes Library
      </footer>

      <BookModal
        open={bookModal}
        onClose={() => { setBookModal(false); setEditingBook(null) }}
        onSave={handleSaveBook}
        initial={editingBook}
      />
      <AuthModal open={authModal} onClose={() => setAuthModal(false)} user={user} />
    </div>
  )
}
