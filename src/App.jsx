import { useState, useEffect, useCallback } from 'react'
import { Plus, PlayCircle, Globe, BookMarked, X, SlidersHorizontal, LogOut, User } from 'lucide-react'
import { supabase } from './lib/supabase'
import { CATEGORIES } from './lib/categories'
import YoutubeCard from './components/YoutubeCard'
import WebsiteCard from './components/WebsiteCard'
import Modal from './components/Modal'
import AddForm from './components/AddForm'
import EmptyState from './components/EmptyState'
import Toast from './components/Toast'
import AuthForm from './components/AuthForm'

const TABS = [
  { id: 'youtube', label: 'YouTube', icon: PlayCircle },
  { id: 'websites', label: 'Websites', icon: Globe },
]

export default function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)

  const [toast, setToast] = useState(null)
  const [activeTab, setActiveTab] = useState('youtube')
  const [youtubeLinks, setYoutubeLinks] = useState([])
  const [websites, setWebsites] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [activeFilter, setActiveFilter] = useState(null)
  const [myOnly, setMyOnly] = useState(false)
  const [error, setError] = useState(null)

  // ── AUTH ──────────────────────────────────────────────
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setAuthLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // ── FETCH ─────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    const [ytRes, wsRes] = await Promise.all([
      supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
      supabase.from('websites').select('*').order('created_at', { ascending: false }),
    ])

    if (ytRes.error) setError(ytRes.error.message)
    else setYoutubeLinks(ytRes.data)

    if (wsRes.error) setError(wsRes.error.message)
    else setWebsites(wsRes.data)

    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) fetchAll()
  }, [user, fetchAll])

  // ── ADD ───────────────────────────────────────────────
  const handleAdd = async ({ url, description, category }) => {
    setSaving(true)
    const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
    const displayName = user.user_metadata?.name || user.email?.split('@')[0]

    const { error } = await supabase.from(table).insert([
      { url, description, category: category || null, user_id: user.id, saved_by: displayName }
    ])

    if (error) {
      setError(error.message)
    } else {
      setShowModal(false)
      await fetchAll()
    }

    setSaving(false)
  }

  // ── DELETE + UNDO ─────────────────────────────────────
  const handleDelete = async (id, type) => {
    const table = type === 'youtube' ? 'youtube_links' : 'websites'
    const list = type === 'youtube' ? youtubeLinks : websites
    const item = list.find(i => i.id === id)
    if (!item) return

    if (type === 'youtube') {
      setYoutubeLinks(prev => prev.filter(i => i.id !== id))
    } else {
      setWebsites(prev => prev.filter(i => i.id !== id))
    }

    const deletedItem = {
      url: item.url,
      description: item.description,
      category: item.category,
      created_at: item.created_at,
      user_id: item.user_id,
      saved_by: item.saved_by,
    }

    const { error } = await supabase.from(table).delete().eq('id', id)

    if (error) {
      setError(error.message)
      return
    }

    setToast({
      message: 'Deleted successfully',
      action: {
        label: 'Undo',
        onClick: async () => {
          try {
            const { error: insertError } = await supabase.from(table).insert([deletedItem])
            if (insertError) { setError(insertError.message); return }
            await fetchAll()
            setToast(null)
          } catch {
            setError('Undo failed')
          }
        }
      }
    })
  }

  const handleLogout = () => supabase.auth.signOut()

  // ── FILTER ────────────────────────────────────────────
  const currentItems = activeTab === 'youtube' ? youtubeLinks : websites
  const myItems = myOnly ? currentItems.filter(i => i.user_id === user?.id) : currentItems
  const filtered = activeFilter ? myItems.filter(i => i.category === activeFilter) : myItems

  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = myItems.filter(i => i.category === cat.id).length
    return acc
  }, {})

  // ── LOADING / AUTH GATE ───────────────────────────────
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#07070d] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!user) return <AuthForm />

  const displayName = user.user_metadata?.name || user.email?.split('@')[0]
  const userInitial = displayName?.[0]?.toUpperCase() ?? '?'

  // ── UI ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#07070d] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-40 px-8 py-4 border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
              <BookMarked size={16} />
            </div>
            <div>
              <p className="font-bold text-lg">LinkVault</p>
              <p className="text-xs text-zinc-500">your personal library</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
              style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div className="w-6 h-6 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
                {userInitial}
              </div>
              <span className="text-sm text-zinc-300 max-w-[160px] truncate">{displayName}</span>
            </div>

            <button
              onClick={handleLogout}
              title="Sign out"
              className="p-2 rounded-xl text-zinc-500 hover:text-white transition"
              style={{ background: 'transparent' }}
              onMouseEnter={e => e.currentTarget.style.background = '#18181b'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <LogOut size={16} />
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold hover:opacity-90 flex items-center gap-2"
            >
              <Plus size={15} />
              Add {activeTab === 'youtube' ? 'Video' : 'Website'}
            </button>
          </div>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1400px] mx-auto px-8 py-14">

        {/* ERROR */}
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl flex justify-between items-center bg-red-900/30 border border-red-700 text-red-300 text-sm">
            <span>{error}</span>
            <button onClick={() => setError(null)}><X size={14} /></button>
          </div>
        )}

        {/* TABS */}
        <div className="flex gap-6 mb-8 border-b border-white/5">
          {TABS.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            const count = tab.id === 'youtube' ? youtubeLinks.length : websites.length

            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
                className={`flex items-center gap-2 pb-3 text-sm font-medium transition ${
                  isActive ? 'text-white border-b-2 border-white' : 'text-zinc-500 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {tab.label}
                <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded">{count}</span>
              </button>
            )
          })}
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-10 items-center">
          <SlidersHorizontal size={14} className="text-zinc-500" />

          {/* MINE TOGGLE */}
          <button
            onClick={() => setMyOnly(prev => !prev)}
            className="flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition"
            style={
              myOnly
                ? { background: '#4f46e5', color: 'white' }
                : { background: '#18181b', color: '#71717a', border: '1px solid transparent' }
            }
          >
            <User size={11} />
            Mine
          </button>

          <div className="w-px h-4 bg-white/10" />

          {/* ALL */}
          <button
            onClick={() => setActiveFilter(null)}
            className="px-3 py-1 rounded text-xs transition"
            style={
              activeFilter === null
                ? { background: 'white', color: 'black' }
                : { background: '#18181b', color: '#71717a' }
            }
          >
            All ({myItems.length})
          </button>

          {/* CATEGORIES */}
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(activeFilter === cat.id ? null : cat.id)}
              className="px-3 py-1 text-xs rounded transition"
              style={
                activeFilter === cat.id
                  ? { background: `${cat.color}25`, border: `1px solid ${cat.color}`, color: 'white' }
                  : { background: '#18181b', color: '#71717a', border: '1px solid transparent' }
              }
            >
              {cat.label} ({categoryCounts[cat.id] || 0})
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-56 skeleton" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState message={myOnly ? 'You haven\'t added anything yet' : 'Nothing here yet'} />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(item =>
              activeTab === 'youtube' ? (
                <YoutubeCard
                  key={item.id}
                  item={item}
                  userId={user.id}
                  onDelete={(id) => handleDelete(id, 'youtube')}
                />
              ) : (
                <WebsiteCard
                  key={item.id}
                  item={item}
                  userId={user.id}
                  onDelete={(id) => handleDelete(id, 'websites')}
                />
              )
            )}
          </div>
        )}

      </main>

      {/* MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <AddForm type={activeTab} onAdd={handleAdd} loading={saving} />
        </Modal>
      )}

      {/* TOAST */}
      {toast && (
        <Toast
          message={toast.message}
          action={toast.action}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  )
}
