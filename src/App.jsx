import { useState, useEffect, useCallback } from 'react'
import { Plus, PlayCircle, Globe, BookMarked, X, SlidersHorizontal, LogOut, User, Search, Trash2, ChevronDown, Users, Eye, EyeOff } from 'lucide-react'
import { supabase } from './lib/supabase'
import { CATEGORIES } from './lib/categories'
import YoutubeCard from './components/YoutubeCard'
import WebsiteCard from './components/WebsiteCard'
import Modal from './components/Modal'
import AddForm from './components/AddForm'
import EditForm from './components/EditForm'
import CommentsModal from './components/CommentsModal'
import NotificationsPanel from './components/NotificationsPanel'
import EmptyState from './components/EmptyState'
import Toast from './components/Toast'
import AuthForm from './components/AuthForm'

const TABS = [
  { id: 'youtube', label: 'YouTube', icon: PlayCircle },
  { id: 'websites', label: 'Websites', icon: Globe },
]

const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest first' },
  { id: 'oldest', label: 'Oldest first' },
  { id: 'alpha', label: 'A → Z' },
  { id: 'category', label: 'By category' },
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

  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')
  const [showSortMenu, setShowSortMenu] = useState(false)
  const [selectedIds, setSelectedIds] = useState(new Set())
  const [editingItem, setEditingItem] = useState(null)
  const [commentingItem, setCommentingItem] = useState(null)
  const [commentCounts, setCommentCounts] = useState({})
  const [notifications, setNotifications] = useState([])
  const [hiddenUsers, setHiddenUsers] = useState(new Set())
  const [showUserFilter, setShowUserFilter] = useState(false)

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
      supabase.from('youtube_links').select('*').or(`is_public.eq.true,user_id.eq.${user.id}`).order('created_at', { ascending: false }),
      supabase.from('websites').select('*').or(`is_public.eq.true,user_id.eq.${user.id}`).order('created_at', { ascending: false }),
    ])

    let ytData = [], wsData = []

    if (ytRes.error) setError(ytRes.error.message)
    else { ytData = ytRes.data; setYoutubeLinks(ytRes.data) }

    if (wsRes.error) setError(wsRes.error.message)
    else { wsData = wsRes.data; setWebsites(wsRes.data) }

    const allIds = [...ytData, ...wsData].map(i => i.id)
    if (allIds.length) {
      const { data: countsData } = await supabase
        .from('comments')
        .select('content_id')
        .in('content_id', allIds)

      const counts = {}
      countsData?.forEach(row => {
        counts[row.content_id] = (counts[row.content_id] || 0) + 1
      })
      setCommentCounts(counts)
    }

    setLoading(false)
  }, [user])

  useEffect(() => {
    if (user) fetchAll()
  }, [user, fetchAll])

  // ── NOTIFICATIONS ─────────────────────────────────────
  useEffect(() => {
    if (!user) return

    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(50)
      .then(({ data }) => { if (data) setNotifications(data) })

    const channel = supabase
      .channel(`notifs:${user.id}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'notifications',
        filter: `user_id=eq.${user.id}`,
      }, ({ new: notif }) => {
        setNotifications(prev => [notif, ...prev])
      })
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [user])

  // ── HIDDEN USERS (persisted per user) ─────────────────
  useEffect(() => {
    if (!user) return
    try {
      const stored = JSON.parse(localStorage.getItem(`lv_hidden_${user.id}`) || '[]')
      setHiddenUsers(new Set(stored))
    } catch {
      setHiddenUsers(new Set())
    }
  }, [user])

  // ── ADD ───────────────────────────────────────────────
  const handleAdd = async ({ url, description, category, isPublic }) => {
    setSaving(true)
    const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
    const displayName = user.user_metadata?.name || user.email?.split('@')[0]

    const { error } = await supabase.from(table).insert([
      { url, description, category: category || null, user_id: user.id, saved_by: displayName, is_public: isPublic ?? true }
    ])

    if (error) {
      setError(error.message)
    } else {
      setShowModal(false)
      await fetchAll()
    }

    setSaving(false)
  }

  // ── EDIT ──────────────────────────────────────────────
  const handleEdit = async ({ id, description, category }) => {
    setSaving(true)
    const table = editingItem.type === 'youtube' ? 'youtube_links' : 'websites'

    const { error } = await supabase
      .from(table)
      .update({ description, category: category || null })
      .eq('id', id)

    if (error) {
      setError(error.message)
    } else {
      setEditingItem(null)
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

    setSelectedIds(prev => { const next = new Set(prev); next.delete(id); return next })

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

  // ── BULK DELETE ───────────────────────────────────────
  const handleBulkDelete = async () => {
    if (selectedIds.size === 0) return
    const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
    const ids = [...selectedIds]

    if (activeTab === 'youtube') {
      setYoutubeLinks(prev => prev.filter(i => !selectedIds.has(i.id)))
    } else {
      setWebsites(prev => prev.filter(i => !selectedIds.has(i.id)))
    }

    setSelectedIds(new Set())

    const { error } = await supabase.from(table).delete().in('id', ids)
    if (error) {
      setError(error.message)
      await fetchAll()
    } else {
      setToast({ message: `${ids.length} item${ids.length > 1 ? 's' : ''} deleted` })
    }
  }

  // ── PRIVACY TOGGLE ───────────────────────────────────
  const handleTogglePrivacy = async (id, currentIsPublic, type) => {
    const table = type === 'youtube' ? 'youtube_links' : 'websites'
    const setter = type === 'youtube' ? setYoutubeLinks : setWebsites

    setter(prev => prev.map(i => i.id === id ? { ...i, is_public: !currentIsPublic } : i))

    const { error } = await supabase
      .from(table)
      .update({ is_public: !currentIsPublic })
      .eq('id', id)

    if (error) {
      setError(error.message)
      setter(prev => prev.map(i => i.id === id ? { ...i, is_public: currentIsPublic } : i))
    }
  }

  const handleMarkAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
    await supabase.from('notifications').update({ is_read: true }).eq('user_id', user.id).eq('is_read', false)
  }

  const handleDeleteNotification = async (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
    await supabase.from('notifications').delete().eq('id', id)
  }

  const handleNotificationClick = async (notif) => {
    if (!notif.is_read) {
      setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, is_read: true } : n))
      await supabase.from('notifications').update({ is_read: true }).eq('id', notif.id)
    }
    const type = notif.content_type
    const list = type === 'youtube' ? youtubeLinks : websites
    const item = list.find(i => i.id === notif.content_id)
    if (item) {
      setActiveTab(type === 'youtube' ? 'youtube' : 'websites')
      setCommentingItem({ item, type })
    }
  }

  const toggleSelect = (id) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const toggleHideUser = (userId) => {
    setHiddenUsers(prev => {
      const next = new Set(prev)
      next.has(userId) ? next.delete(userId) : next.add(userId)
      localStorage.setItem(`lv_hidden_${user.id}`, JSON.stringify([...next]))
      return next
    })
  }

  const handleLogout = () => supabase.auth.signOut()

  // ── FILTER + SEARCH + SORT ────────────────────────────
  const currentItems = activeTab === 'youtube' ? youtubeLinks : websites

  // Default community feed: hide own posts + any user-hidden users
  const myItems = myOnly
    ? currentItems.filter(i => i.user_id === user?.id)
    : currentItems.filter(i => i.user_id !== user?.id && !hiddenUsers.has(i.user_id))

  const categoryFiltered = activeFilter ? myItems.filter(i => i.category === activeFilter) : myItems

  const q = searchQuery.trim().toLowerCase()
  const searched = q
    ? categoryFiltered.filter(i =>
        i.url.toLowerCase().includes(q) ||
        (i.description || '').toLowerCase().includes(q)
      )
    : categoryFiltered

  const displayItems = [...searched].sort((a, b) => {
    if (sortOrder === 'oldest') return new Date(a.created_at) - new Date(b.created_at)
    if (sortOrder === 'alpha') return (a.description || a.url).localeCompare(b.description || b.url)
    if (sortOrder === 'category') return (a.category || '').localeCompare(b.category || '')
    return new Date(b.created_at) - new Date(a.created_at)
  })

  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = myItems.filter(i => i.category === cat.id).length
    return acc
  }, {})

  const activeSortLabel = SORT_OPTIONS.find(o => o.id === sortOrder)?.label

  // All unique non-self users across both tabs (for the user filter dropdown)
  const uniqueOtherUsers = (() => {
    const seen = new Map()
    ;[...youtubeLinks, ...websites].forEach(i => {
      if (i.user_id !== user?.id && !seen.has(i.user_id)) {
        seen.set(i.user_id, i.saved_by || 'Unknown')
      }
    })
    return [...seen.entries()].map(([id, name]) => ({ id, name }))
  })()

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
    <div className="min-h-screen bg-[#07070d] text-white" onClick={() => { setShowSortMenu(false); setShowUserFilter(false) }}>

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

            <NotificationsPanel
              notifications={notifications}
              onMarkAllRead={handleMarkAllRead}
              onDelete={handleDeleteNotification}
              onNotificationClick={handleNotificationClick}
            />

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
                onClick={() => { setActiveTab(tab.id); setActiveFilter(null); setSelectedIds(new Set()); setSearchQuery('') }}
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

        {/* SEARCH + SORT ROW */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="flex items-center gap-2 flex-1 px-3.5 py-2 rounded-xl"
            style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            <Search size={14} style={{ color: '#3d4a5c', flexShrink: 0 }} />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by URL or description…"
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: '#e2e8f0' }}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-zinc-600 hover:text-zinc-400 transition">
                <X size={13} />
              </button>
            )}
          </div>

          {/* USERS FILTER */}
          {!myOnly && uniqueOtherUsers.length > 0 && (
            <div className="relative" onClick={e => e.stopPropagation()}>
              <button
                onClick={() => setShowUserFilter(prev => !prev)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm transition-all"
                style={{
                  background: '#111119',
                  border: hiddenUsers.size > 0 ? '1px solid rgba(239,68,68,0.25)' : '1px solid rgba(255,255,255,0.07)',
                  color: hiddenUsers.size > 0 ? '#f87171' : '#94a3b8',
                  whiteSpace: 'nowrap',
                }}
              >
                <Users size={13} />
                {hiddenUsers.size > 0 ? `${hiddenUsers.size} hidden` : 'Users'}
                <ChevronDown size={13} style={{ color: '#3d4a5c', transform: showUserFilter ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
              </button>
              {showUserFilter && (
                <div
                  className="absolute right-0 top-full mt-1.5 z-30 rounded-xl overflow-hidden py-1 w-52"
                  style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
                >
                  <div className="px-4 py-2.5 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span className="text-xs font-semibold" style={{ color: '#71717a' }}>Filter by user</span>
                    {hiddenUsers.size > 0 && (
                      <button
                        onClick={() => { setHiddenUsers(new Set()); localStorage.removeItem(`lv_hidden_${user.id}`) }}
                        className="text-xs transition-all"
                        style={{ color: '#6366f1' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#a5b4fc'}
                        onMouseLeave={e => e.currentTarget.style.color = '#6366f1'}
                      >
                        Show all
                      </button>
                    )}
                  </div>
                  {uniqueOtherUsers.map(({ id, name }) => {
                    const isHidden = hiddenUsers.has(id)
                    return (
                      <button
                        key={id}
                        onClick={() => toggleHideUser(id)}
                        className="w-full flex items-center justify-between px-4 py-2.5 text-xs transition-all"
                        style={{ color: isHidden ? '#4b5563' : '#94a3b8', background: 'transparent' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                            style={{
                              background: isHidden ? 'rgba(255,255,255,0.04)' : 'rgba(99,102,241,0.15)',
                              color: isHidden ? '#4b5563' : '#818cf8',
                            }}
                          >
                            {name?.[0]?.toUpperCase() ?? '?'}
                          </div>
                          <span style={{ textDecoration: isHidden ? 'line-through' : 'none' }}>{name}</span>
                        </div>
                        {isHidden
                          ? <EyeOff size={11} style={{ color: '#4b5563' }} />
                          : <Eye size={11} style={{ color: '#4b5563' }} />
                        }
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          {/* SORT DROPDOWN */}
          <div className="relative" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setShowSortMenu(prev => !prev)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm transition-all"
              style={{
                background: '#111119',
                border: '1px solid rgba(255,255,255,0.07)',
                color: '#94a3b8',
                whiteSpace: 'nowrap',
              }}
            >
              {activeSortLabel}
              <ChevronDown size={13} style={{ color: '#3d4a5c', transform: showSortMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s' }} />
            </button>
            {showSortMenu && (
              <div
                className="absolute right-0 top-full mt-1.5 z-30 rounded-xl overflow-hidden py-1 w-40"
                style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
              >
                {SORT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => { setSortOrder(opt.id); setShowSortMenu(false) }}
                    className="w-full text-left px-4 py-2 text-sm transition-all"
                    style={{
                      color: sortOrder === opt.id ? '#e2e8f0' : '#71717a',
                      background: sortOrder === opt.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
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

          {/* RESULT COUNT */}
          {(searchQuery || activeFilter || sortOrder !== 'newest' || hiddenUsers.size > 0) && (
            <span className="ml-auto text-xs" style={{ color: '#3d4a5c' }}>
              {displayItems.length} result{displayItems.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-56 skeleton" />
            ))}
          </div>
        ) : displayItems.length === 0 ? (
          <EmptyState message={
            searchQuery
              ? `No results for "${searchQuery}"`
              : myOnly
                ? "You haven't added anything yet"
                : hiddenUsers.size > 0
                  ? 'All users are hidden — adjust your user filter'
                  : 'No community posts yet'
          } />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {displayItems.map(item =>
              activeTab === 'youtube' ? (
                <YoutubeCard
                  key={item.id}
                  item={item}
                  userId={user.id}
                  isSelected={selectedIds.has(item.id)}
                  onSelect={() => toggleSelect(item.id)}
                  onEdit={(i) => setEditingItem({ item: i, type: 'youtube' })}
                  onDelete={(id) => handleDelete(id, 'youtube')}
                  onComment={() => setCommentingItem({ item, type: 'youtube' })}
                  onTogglePrivacy={(id, isPublic) => handleTogglePrivacy(id, isPublic, 'youtube')}
                  commentCount={commentCounts[item.id] || 0}
                />
              ) : (
                <WebsiteCard
                  key={item.id}
                  item={item}
                  userId={user.id}
                  isSelected={selectedIds.has(item.id)}
                  onSelect={() => toggleSelect(item.id)}
                  onEdit={(i) => setEditingItem({ item: i, type: 'websites' })}
                  onDelete={(id) => handleDelete(id, 'websites')}
                  onComment={() => setCommentingItem({ item, type: 'website' })}
                  onTogglePrivacy={(id, isPublic) => handleTogglePrivacy(id, isPublic, 'websites')}
                  commentCount={commentCounts[item.id] || 0}
                />
              )
            )}
          </div>
        )}

      </main>

      {/* BULK DELETE BAR */}
      {selectedIds.size > 0 && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-5 py-3 rounded-2xl animate-fadeUp"
          style={{ background: '#16161f', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 40px rgba(0,0,0,0.6)' }}
        >
          <span className="text-sm font-medium" style={{ color: '#94a3b8' }}>
            {selectedIds.size} selected
          </span>
          <button
            onClick={() => setSelectedIds(new Set())}
            className="text-xs px-3 py-1.5 rounded-lg transition"
            style={{ color: '#71717a', background: 'rgba(255,255,255,0.05)' }}
          >
            Cancel
          </button>
          <button
            onClick={handleBulkDelete}
            className="flex items-center gap-2 text-sm font-semibold px-4 py-1.5 rounded-lg transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff' }}
          >
            <Trash2 size={13} />
            Delete {selectedIds.size}
          </button>
        </div>
      )}

      {/* ADD MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <AddForm type={activeTab} onAdd={handleAdd} loading={saving} />
        </Modal>
      )}

      {/* EDIT MODAL */}
      {editingItem && (
        <Modal onClose={() => setEditingItem(null)}>
          <EditForm
            item={editingItem.item}
            type={editingItem.type}
            onEdit={handleEdit}
            onCancel={() => setEditingItem(null)}
            loading={saving}
          />
        </Modal>
      )}

      {/* COMMENTS MODAL */}
      {commentingItem && (
        <CommentsModal
          item={commentingItem.item}
          type={commentingItem.type}
          user={user}
          onClose={() => setCommentingItem(null)}
          onCountChange={(id, count) => setCommentCounts(prev => ({ ...prev, [id]: count }))}
        />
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
