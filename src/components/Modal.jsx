import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    if (!open) return
    const fn = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = '' }
  }, [open, onClose])

  if (!open) return null

  const w = { sm:'max-w-sm', md:'max-w-md', lg:'max-w-lg', xl:'max-w-2xl' }[size]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-6"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="absolute inset-0 bg-charcoal-900/50 dark:bg-charcoal-900/75 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={`relative w-full ${w} animate-scale-in`}>
        <div className="card p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-xl text-charcoal-800 dark:text-parchment-100 font-medium">{title}</h2>
            <button onClick={onClose} className="btn-icon"><X size={16} /></button>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
