const BASE = 'https://www.googleapis.com/books/v1/volumes'

/**
 * Search Google Books by title.
 * Returns array of { title, authors, cover, googleId }
 */
export async function searchBooks(query) {
  if (!query || query.length < 2) return []
  try {
    const res = await fetch(`${BASE}?q=${encodeURIComponent(query)}&maxResults=6&printType=books`)
    if (!res.ok) return []
    const json = await res.json()
    if (!json.items) return []
    return json.items.map(item => {
      const info = item.volumeInfo || {}
      const img  = info.imageLinks
      // Prefer higher-res cover; fallback chain
      const cover = img?.large || img?.medium || img?.thumbnail || img?.smallThumbnail || null
      // Force HTTPS
      const coverHttps = cover ? cover.replace('http://', 'https://') : null
      return {
        googleId: item.id,
        title:    info.title || 'Unknown Title',
        authors:  (info.authors || []).join(', '),
        cover:    coverHttps,
      }
    })
  } catch (e) {
    console.error('Google Books search error:', e)
    return []
  }
}

/**
 * Fetch a single book by Google Books ID.
 */
export async function fetchBookById(id) {
  try {
    const res  = await fetch(`${BASE}/${id}`)
    const json = await res.json()
    const info = json.volumeInfo || {}
    const img  = info.imageLinks
    const cover = img?.large || img?.medium || img?.thumbnail || null
    return {
      googleId: id,
      title:    info.title || '',
      authors:  (info.authors || []).join(', '),
      cover:    cover ? cover.replace('http://', 'https://') : null,
    }
  } catch {
    return null
  }
}
