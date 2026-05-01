import React, { useState } from 'react'
import Modal from './Modal'
import Spinner from './Spinner'
import { uploadImage } from '../lib/db'
import { Type, Image as Img, Upload, X } from 'lucide-react'

export default function AddQuoteModal({ open, onClose, onSave }) {
  const [type, setType]       = useState('text')
  const [text, setText]       = useState('')
  const [page, setPage]       = useState('')
  const [tags, setTags]       = useState('')
  const [file, setFile]       = useState(null)
  const [preview, setPreview] = useState(null)
  const [saving, setSaving]   = useState(false)

  function reset() { setText(''); setPage(''); setTags(''); setFile(null); setPreview(null); setType('text') }
  function handleClose() { reset(); onClose() }

  function handleFile(e) {
    const f = e.target.files?.[0]; if (!f) return
    setFile(f); setPreview(URL.createObjectURL(f))
  }

  async function handleSave() {
    if (type === 'text' && !text.trim()) return
    if (type === 'image' && !file) return
    setSaving(true)
    try {
      let image_url = null
      if (type === 'image' && file) image_url = await uploadImage(file)
      const tagList = tags.split(',').map(t => t.trim()).filter(Boolean)
      await onSave({ type, text: text.trim(), page: page.trim(), tags: tagList, image_url })
      reset(); onClose()
    } finally { setSaving(false) }
  }

  return (
    <Modal open={open} onClose={handleClose} title="Add Quote" size="lg">
      {/* Type tabs */}
      <div className="flex gap-1.5 mb-5 p-1 bg-parchment-100 dark:bg-charcoal-800 rounded-xl">
        {[{k:'text',icon:Type,l:'Text'},{k:'image',icon:Img,l:'Image'}].map(({k,icon:Icon,l}) => (
          <button key={k} onClick={() => setType(k)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm rounded-lg transition-all font-medium
              ${type === k
                ? 'bg-white dark:bg-charcoal-700 text-charcoal-800 dark:text-parchment-100 shadow-sm'
                : 'text-charcoal-400 dark:text-charcoal-500 hover:text-charcoal-600 dark:hover:text-charcoal-300'}`}>
            <Icon size={13} />{l}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {type === 'text' ? (
          <textarea className="input resize-none font-serif italic text-base" rows={4}
            placeholder="Type the quote here…" value={text}
            onChange={e => setText(e.target.value)} autoFocus />
        ) : (
          preview ? (
            <div className="relative rounded-xl overflow-hidden border border-parchment-200 dark:border-charcoal-700">
              <img src={preview} alt="" className="w-full max-h-56 object-contain bg-parchment-50 dark:bg-charcoal-900" />
              <button onClick={() => { setFile(null); setPreview(null) }}
                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-charcoal-900/70 text-white flex items-center justify-center hover:bg-charcoal-900">
                <X size={13} />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-parchment-300 dark:border-charcoal-600 rounded-xl cursor-pointer hover:border-charcoal-400 dark:hover:border-charcoal-500 hover:bg-parchment-50 dark:hover:bg-charcoal-800/50 transition-all group">
              <Upload size={20} className="text-charcoal-400 group-hover:text-charcoal-600 dark:group-hover:text-charcoal-300 mb-2 transition-colors" />
              <span className="text-sm text-charcoal-400 dark:text-charcoal-500">Upload quote screenshot</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </label>
          )
        )}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="section-label block mb-1.5">Page</label>
            <input className="input" placeholder="e.g. 42" value={page} onChange={e => setPage(e.target.value)} />
          </div>
          <div>
            <label className="section-label block mb-1.5">Tags</label>
            <input className="input" placeholder="love, wisdom…" value={tags} onChange={e => setTags(e.target.value)} />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button onClick={handleSave}
            disabled={(type==='text'&&!text.trim())||(type==='image'&&!file)||saving}
            className="btn-primary flex-1 disabled:opacity-40">
            {saving ? <Spinner size={15} /> : null} Save Quote
          </button>
          <button onClick={handleClose} className="btn-ghost">Cancel</button>
        </div>
      </div>
    </Modal>
  )
}
