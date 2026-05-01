import React, { useState, useMemo } from 'react'
import { ArrowLeft, Plus, RefreshCw } from 'lucide-react'
import QuoteCard from './QuoteCard'
import AddQuoteModal from './AddQuoteModal'
import Lightbox from './Lightbox'
import Spinner from './Spinner'

const FILTERS = ['All','Pinned','Favorites','Text','Images']

export default function BookView({ book, quotes, loading, canEdit,
  onBack, onAddQuote, onEditQuote, onDeleteQuote, onFavorite, onPin, searchQuery }) {

  const [addOpen, setAddOpen]       = useState(false)
  const [lightbox, setLightbox]     = useState(null)
  const [filter, setFilter]         = useState('All')

  const filtered = useMemo(() => {
    let q = [...quotes]
    q.sort((a,b) => (b.pinned?1:0)-(a.pinned?1:0))
    if (filter === 'Pinned')    q = q.filter(x => x.pinned)
    if (filter === 'Favorites') q = q.filter(x => x.favorite)
    if (filter === 'Text')      q = q.filter(x => x.type === 'text')
    if (filter === 'Images')    q = q.filter(x => x.type === 'image')
    if (searchQuery) {
      const s = searchQuery.toLowerCase()
      q = q.filter(x => (x.text||'').toLowerCase().includes(s) ||
        (x.tags||[]).some(t => t.toLowerCase().includes(s)))
    }
    return q
  }, [quotes, filter, searchQuery])

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-start gap-3 mb-8">
        <button onClick={onBack} className="btn-icon mt-1 flex-shrink-0"><ArrowLeft size={18}/></button>
        <div className="flex-1 flex items-start gap-4">
          {book.cover && (
            <img src={book.cover} alt={book.title}
              className="hidden sm:block w-16 h-24 object-cover rounded-lg shadow-md flex-shrink-0" />
          )}
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal-800 dark:text-parchment-100 leading-tight">
              {book.title}
            </h2>
            {book.authors && <p className="text-sm text-charcoal-400 mt-0.5">{book.authors}</p>}
            <p className="text-xs text-charcoal-400 dark:text-charcoal-500 mt-1">
              {quotes.length} quote{quotes.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        {canEdit && (
          <button onClick={() => setAddOpen(true)} className="btn-primary flex-shrink-0 gap-1.5">
            <Plus size={14}/> Add Quote
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border transition-all
              ${filter === f
                ? 'bg-charcoal-800 dark:bg-parchment-200 text-white dark:text-charcoal-900 border-transparent'
                : 'border-parchment-300 dark:border-charcoal-600 text-charcoal-500 dark:text-charcoal-400 bg-white/60 dark:bg-charcoal-800/50 hover:border-charcoal-400 dark:hover:border-charcoal-500'
              }`}>
            {f}
          </button>
        ))}
      </div>

      {/* Quotes */}
      {loading ? (
        <div className="flex justify-center py-20"><Spinner size={24} className="text-charcoal-400" /></div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="font-serif text-xl italic text-charcoal-300 dark:text-charcoal-600 mb-3">
            {quotes.length === 0 ? '"Every book starts with a single quote…"' : 'No quotes match.'}
          </p>
          {canEdit && quotes.length === 0 && (
            <button onClick={() => setAddOpen(true)} className="btn-primary mt-2">Add first quote</button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map(q => (
            <QuoteCard key={q.id} quote={q} bookTitle={book.title} canEdit={canEdit}
              onEdit={changes => onEditQuote(q.id, changes)}
              onDelete={() => onDeleteQuote(q.id)}
              onFavorite={() => onFavorite(q.id)}
              onPin={() => onPin(q.id)}
              onImageClick={src => setLightbox(src)} />
          ))}
        </div>
      )}

      <AddQuoteModal open={addOpen} onClose={() => setAddOpen(false)} onSave={onAddQuote} />
      {lightbox && <Lightbox src={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  )
}
