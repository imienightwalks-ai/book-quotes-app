import React, { useState } from 'react'
import { Heart, Pin, Share2, Edit2, Trash2, Check, X, ZoomIn } from 'lucide-react'

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function QuoteCard({ quote, bookTitle, canEdit, onEdit, onDelete, onFavorite, onPin, onImageClick }) {
  const [copied, setCopied]   = useState(false)
  const [editing, setEditing] = useState(false)
  const [eText, setEText]     = useState(quote.text || '')
  const [ePage, setEPage]     = useState(quote.page || '')
  const [eTags, setETags]     = useState((quote.tags || []).join(', '))
  const [saving, setSaving]   = useState(false)

  async function handleShare() {
    const t = quote.type === 'text' ? `"${quote.text}"\n— ${bookTitle}` : `Quote from "${bookTitle}"`
    await navigator.clipboard.writeText(t).catch(() => {})
    setCopied(true); setTimeout(() => setCopied(false), 1600)
  }

  async function saveEdit() {
    setSaving(true)
    await onEdit({ text: eText, page: ePage, tags: eTags.split(',').map(t=>t.trim()).filter(Boolean) })
    setSaving(false); setEditing(false)
  }

  return (
    <div className={`card p-5 animate-slide-up
      ${quote.pinned ? 'border-amber-400/40 dark:border-amber-500/30' : ''}
      ${quote.favorite ? 'border-l-2 border-l-amber-400' : ''}`}>

      {quote.pinned && (
        <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold mb-2.5">
          <Pin size={10} className="fill-amber-400" /> Pinned
        </div>
      )}

      {editing ? (
        <div className="space-y-3">
          <textarea className="input resize-none font-serif italic text-base min-h-[80px]"
            value={eText} onChange={e => setEText(e.target.value)} autoFocus />
          <div className="grid grid-cols-2 gap-2">
            <input className="input text-sm" placeholder="Page" value={ePage} onChange={e => setEPage(e.target.value)} />
            <input className="input text-sm" placeholder="Tags" value={eTags} onChange={e => setETags(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <button onClick={saveEdit} disabled={saving} className="btn-primary text-xs py-1.5 gap-1 disabled:opacity-40">
              <Check size={12} /> Save
            </button>
            <button onClick={() => setEditing(false)} className="btn-ghost text-xs py-1.5 gap-1">
              <X size={12} /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {quote.type === 'image' && quote.image_url ? (
            <div className="relative group/img cursor-zoom-in overflow-hidden rounded-xl mb-3"
              onClick={() => onImageClick(quote.image_url)}>
              <img src={quote.image_url} alt="Quote"
                className="w-full h-auto object-cover max-h-72 transition-transform duration-500 group-hover/img:scale-[1.02]" />
              <div className="absolute inset-0 bg-charcoal-900/0 group-hover/img:bg-charcoal-900/20 transition-all flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover/img:opacity-100 transition-all drop-shadow-lg" size={26} />
              </div>
            </div>
          ) : (
            <blockquote className="font-serif text-base sm:text-lg italic leading-relaxed text-charcoal-700 dark:text-parchment-200 mb-3">
              "{quote.text}"
            </blockquote>
          )}

          {quote.page && (
            <p className="text-xs text-charcoal-400 dark:text-charcoal-500 mb-2 font-sans">p. {quote.page}</p>
          )}

          {quote.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {quote.tags.map(t => <span key={t} className="tag">#{t}</span>)}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-parchment-100 dark:border-charcoal-700/60">
            <span className="text-xs text-charcoal-300 dark:text-charcoal-600">{formatDate(quote.created_at)}</span>
            <div className="flex items-center gap-0.5">
              <button onClick={onFavorite} className={`btn-icon ${quote.favorite ? 'text-amber-400' : ''}`} title="Favorite">
                <Heart size={14} className={quote.favorite ? 'fill-amber-400' : ''} />
              </button>
              {canEdit && (
                <button onClick={onPin} className={`btn-icon ${quote.pinned ? 'text-amber-400' : ''}`} title="Pin">
                  <Pin size={14} className={quote.pinned ? 'fill-amber-400' : ''} />
                </button>
              )}
              <button onClick={handleShare} className="btn-icon" title="Copy">
                {copied ? <Check size={14} className="text-green-500" /> : <Share2 size={14} />}
              </button>
              {canEdit && quote.type === 'text' && (
                <button onClick={() => setEditing(true)} className="btn-icon" title="Edit">
                  <Edit2 size={14} />
                </button>
              )}
              {canEdit && (
                <button onClick={onDelete} className="btn-icon hover:text-red-500" title="Delete">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
