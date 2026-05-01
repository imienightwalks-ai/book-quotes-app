import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Lightbox({ src, onClose }) {
  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', fn)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}>
      <div className="absolute inset-0 bg-charcoal-900/92 backdrop-blur-md" />
      <div className="relative z-10 max-w-4xl w-full animate-scale-in" onClick={e => e.stopPropagation()}>
        <button onClick={onClose}
          className="absolute -top-11 right-0 text-parchment-300 hover:text-white p-2 transition-colors">
          <X size={22} />
        </button>
        <img src={src} alt="Quote" className="w-full h-auto max-h-[88vh] object-contain rounded-2xl shadow-2xl" />
      </div>
    </div>
  )
}
