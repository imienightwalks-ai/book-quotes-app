import React, { useState } from 'react'
import { BookOpen, MoreVertical, Edit2, Trash2 } from 'lucide-react'

export default function BookCard({ book, onClick, onEdit, onDelete, canEdit }) {
  const [menu, setMenu] = useState(false)
  const q = book.quote_count ?? 0

  return (
    <div className="group relative cursor-pointer animate-slide-up" onClick={onClick}>
      {/* Cover */}
      <div className="relative overflow-hidden rounded-xl aspect-[3/4] shadow-md group-hover:shadow-xl transition-all duration-300 mb-3">
        {book.cover
          ? <img src={book.cover} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
          : <div className="w-full h-full flex flex-col items-center justify-center gap-2
              bg-gradient-to-br from-parchment-200 via-parchment-300 to-parchment-400
              dark:from-charcoal-700 dark:via-charcoal-600 dark:to-charcoal-700">
              <BookOpen size={28} strokeWidth={1.2} className="text-charcoal-400 dark:text-charcoal-500" />
              <span className="text-[10px] uppercase tracking-widest text-charcoal-400 dark:text-charcoal-500 font-sans">No Cover</span>
            </div>
        }
        <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/15 transition-colors duration-300 rounded-xl" />

        {canEdit && (
          <div className="absolute top-2 right-2" onClick={e => e.stopPropagation()}>
            <button onClick={() => setMenu(m => !m)}
              className="w-7 h-7 rounded-lg bg-white/90 dark:bg-charcoal-800/90 backdrop-blur-sm
                         flex items-center justify-center text-charcoal-600 dark:text-charcoal-300
                         shadow-sm hover:bg-white dark:hover:bg-charcoal-700 transition-all
                         opacity-0 group-hover:opacity-100">
              <MoreVertical size={13} />
            </button>
            {menu && (
              <div className="absolute right-0 top-9 w-36 card shadow-xl py-1 z-20 animate-scale-in">
                <button onClick={() => { setMenu(false); onEdit() }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-charcoal-700 dark:text-charcoal-300 hover:bg-parchment-50 dark:hover:bg-charcoal-700 transition-colors">
                  <Edit2 size={12} /> Edit
                </button>
                <button onClick={() => { setMenu(false); onDelete() }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  <Trash2 size={12} /> Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <h3 className="font-serif text-sm font-medium text-charcoal-800 dark:text-parchment-100 leading-snug line-clamp-2 group-hover:text-charcoal-600 dark:group-hover:text-parchment-200 transition-colors">
        {book.title}
      </h3>
      {book.authors && (
        <p className="text-xs text-charcoal-400 dark:text-charcoal-500 mt-0.5 truncate font-sans">{book.authors}</p>
      )}
      <p className="text-xs text-charcoal-400 dark:text-charcoal-500 mt-1 font-sans">
        {q} quote{q !== 1 ? 's' : ''}
      </p>
    </div>
  )
}
