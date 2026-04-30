import { useState, useEffect, useRef } from 'react'
import { Bell, X, PlayCircle, Globe } from 'lucide-react'

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days}d ago`
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function NotificationsPanel({ notifications, onMarkAllRead, onDelete, onNotificationClick }) {
  const [open, setOpen] = useState(false)
  const panelRef = useRef(null)

  const unreadCount = notifications.filter(n => !n.is_read).length

  useEffect(() => {
    const handler = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    if (open) document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div className="relative" ref={panelRef}>

      {/* Bell button */}
      <button
        onClick={() => setOpen(p => !p)}
        className="relative p-2 rounded-xl transition-all"
        style={{
          background: open ? '#18181b' : 'transparent',
          color: unreadCount > 0 ? '#f59e0b' : '#71717a',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = '#18181b' }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = 'transparent' }}
        title="Notifications"
      >
        <Bell size={16} />
        {unreadCount > 0 && (
          <span
            className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-0.5 rounded-full flex items-center justify-center text-[10px] font-bold"
            style={{ background: '#f59e0b', color: '#000' }}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-[360px] rounded-2xl overflow-hidden animate-fadeUp"
          style={{
            background: '#111119',
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: '0 16px 60px rgba(0,0,0,0.7)',
            zIndex: 9999,
          }}
        >
          {/* Panel header */}
          <div
            className="flex items-center justify-between px-5 py-3.5"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">Notifications</span>
              {unreadCount > 0 && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}
                >
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllRead}
                className="text-xs transition-all"
                style={{ color: '#6366f1' }}
                onMouseEnter={e => e.currentTarget.style.color = '#a5b4fc'}
                onMouseLeave={e => e.currentTarget.style.color = '#6366f1'}
              >
                Mark all read
              </button>
            )}
          </div>

          {/* Notification list */}
          <div style={{ maxHeight: '420px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 gap-2">
                <Bell size={28} style={{ color: '#1a1a28' }} />
                <p className="text-sm" style={{ color: '#2d3a4a' }}>All caught up!</p>
              </div>
            ) : (
              notifications.map(notif => {
                const initial = notif.actor_name?.[0]?.toUpperCase() ?? '?'
                const isYT = notif.content_type === 'youtube'

                return (
                  <div
                    key={notif.id}
                    className="relative flex gap-3 px-4 py-3.5 cursor-pointer group transition-all"
                    style={{
                      background: notif.is_read ? 'transparent' : 'rgba(99,102,241,0.04)',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                    onMouseLeave={e => e.currentTarget.style.background = notif.is_read ? 'transparent' : 'rgba(99,102,241,0.04)'}
                    onClick={() => { onNotificationClick(notif); setOpen(false) }}
                  >
                    {/* Unread left bar */}
                    {!notif.is_read && (
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full"
                        style={{ background: '#6366f1' }}
                      />
                    )}

                    {/* Avatar */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                      style={{
                        background: 'rgba(99,102,241,0.15)',
                        color: '#818cf8',
                        border: '1px solid rgba(99,102,241,0.2)',
                      }}
                    >
                      {initial}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-relaxed" style={{ color: '#94a3b8' }}>
                        <span className="font-semibold text-white">{notif.actor_name}</span>
                        {' commented on your '}
                        <span
                          className="inline-flex items-center gap-1 font-medium"
                          style={{ color: isYT ? '#ef4444' : '#6366f1' }}
                        >
                          {isYT ? <PlayCircle size={11} /> : <Globe size={11} />}
                          {isYT ? 'YouTube video' : 'website'}
                        </span>
                      </p>

                      <p
                        className="text-xs mt-1.5 line-clamp-2"
                        style={{
                          color: '#64748b',
                          fontStyle: 'italic',
                          paddingLeft: '8px',
                          borderLeft: '2px solid rgba(255,255,255,0.08)',
                        }}
                      >
                        "{notif.comment_text}"
                      </p>

                      {notif.content_desc && (
                        <p className="text-xs mt-1 truncate" style={{ color: '#374151' }}>
                          {notif.content_desc}
                        </p>
                      )}

                      <p className="text-xs mt-1.5" style={{ color: '#374151' }}>
                        {timeAgo(notif.created_at)}
                      </p>
                    </div>

                    {/* Dismiss */}
                    <button
                      onClick={e => { e.stopPropagation(); onDelete(notif.id) }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all self-start mt-0.5 shrink-0"
                      style={{ color: '#3d4a5c' }}
                      title="Dismiss"
                      onMouseEnter={e => e.currentTarget.style.color = '#f87171'}
                      onMouseLeave={e => e.currentTarget.style.color = '#3d4a5c'}
                    >
                      <X size={12} />
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
