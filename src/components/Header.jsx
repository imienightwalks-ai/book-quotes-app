import React from 'react'
import { Moon, Sun, LogIn, User, Search } from 'lucide-react'

export default function Header({ user, canEdit, darkMode, setDarkMode, onAuthClick, stats, searchQuery, setSearchQuery }) {
  return (
    <header className="sticky top-0 z-30 border-b border-parchment-200/70 dark:border-charcoal-700/60
                       bg-parchment-100/85 dark:bg-charcoal-900/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
        {/* Brand */}
        <div className="flex-shrink-0">
          <span className="font-serif text-lg font-medium text-charcoal-800 dark:text-parchment-100 tracking-tight">
            Jemico's Library
          </span>
          <div className="hidden sm:flex items-center gap-2 text-xs text-charcoal-400 dark:text-charcoal-500 mt-0.5">
            <span>{stats.books} books</span>
            <span>·</span>
            <span>{stats.quotes} quotes</span>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-xs relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" />
          <input className="input pl-9 py-1.5 text-sm" placeholder="Search…"
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>

        <div className="flex items-center gap-1.5 ml-auto">
          {canEdit && (
            <span className="hidden sm:inline text-xs font-semibold uppercase tracking-widest text-amber-500 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/40 px-2.5 py-1 rounded-full">
              Editor
            </span>
          )}
          <button onClick={() => setDarkMode(d => !d)} className="btn-icon" title="Toggle dark mode">
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button onClick={onAuthClick} className="btn-icon" title={user ? 'Account' : 'Sign in'}>
            {user ? <User size={15} /> : <LogIn size={15} />}
          </button>
        </div>
      </div>
    </header>
  )
}
