import { useState } from 'react'
import { ExternalLink, Trash2, PlayCircle, User, Copy, Check, Pencil, MessageCircle, Lock, LockOpen } from 'lucide-react'
import { CATEGORIES } from '../lib/categories'

function getYoutubeThumbnail(url) {
  try {
    const u = new URL(url)
    let videoId = u.searchParams.get('v')
    if (!videoId && u.hostname === 'youtu.be') {
      videoId = u.pathname.slice(1)
    }
    if (videoId) return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
  } catch {
    // invalid url
  }
  return null
}

export default function YoutubeCard({ item, onDelete, onEdit, onComment, onTogglePrivacy, userId, isSelected, onSelect, commentCount }) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const LIMIT = 120
  const desc = item.description || ''
  const isLong = desc.length > LIMIT

  const thumb = getYoutubeThumbnail(item.url)
  const date = new Date(item.created_at).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  })
  const category = item.category ? CATEGORIES.find((c) => c.id === item.category) : null
  const isOwner = item.user_id === userId

  const handleCopy = () => {
    navigator.clipboard.writeText(item.url)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div
      className="card-yt group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
      style={{
        background: '#111119',
        border: isSelected ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.07)',
        boxShadow: isSelected ? '0 0 0 2px rgba(239,68,68,0.15)' : 'none',
      }}
    >
      {/* Checkbox */}
      <div
        className={`absolute top-2.5 left-2.5 z-10 transition-opacity duration-200 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
      >
        <button
          onClick={onSelect}
          className="w-5 h-5 rounded-md flex items-center justify-center transition-all"
          style={{
            background: isSelected ? '#ef4444' : 'rgba(0,0,0,0.6)',
            border: isSelected ? '1.5px solid #ef4444' : '1.5px solid rgba(255,255,255,0.3)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {isSelected && <Check size={11} color="white" strokeWidth={3} />}
        </button>
      </div>

      {thumb ? (
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="relative overflow-hidden block"
          style={{ aspectRatio: '16/9' }}
        >
          <img
            src={thumb}
            alt="thumbnail"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{
                background: 'rgba(0,0,0,0.6)',
                backdropFilter: 'blur(6px)',
                border: '2px solid rgba(255,255,255,0.2)',
              }}
            >
              <PlayCircle size={26} style={{ color: 'white' }} />
            </div>
          </div>
          <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between">
            <div className="flex flex-col gap-1 items-start">
              <span
                className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: 'rgba(220,0,0,0.88)', color: '#fff', backdropFilter: 'blur(4px)' }}
              >
                <PlayCircle size={11} /> YouTube
              </span>
              {!item.is_public && (
                <span
                  className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: 'rgba(245,158,11,0.88)', color: '#fff', backdropFilter: 'blur(4px)' }}
                >
                  <Lock size={9} /> Private
                </span>
              )}
            </div>
            {category && (
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: `${category.color}cc`, color: '#fff', backdropFilter: 'blur(4px)' }}
              >
                {category.label}
              </span>
            )}
          </div>
        </a>
      ) : (
        <div
          className="relative flex items-center justify-center"
          style={{ aspectRatio: '16/9', background: 'linear-gradient(135deg, #0d0d14, #14141e)' }}
        >
          <PlayCircle size={36} style={{ color: '#ef4444', opacity: 0.18 }} />
          {!item.is_public && (
            <span
              className="absolute bottom-2.5 left-2.5 flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(245,158,11,0.88)', color: '#fff' }}
            >
              <Lock size={9} /> Private
            </span>
          )}
          {category && (
            <span
              className="absolute bottom-2.5 right-2.5 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: `${category.color}dd`, color: '#fff' }}
            >
              {category.label}
            </span>
          )}
        </div>
      )}

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex-1">
          <p className="text-sm leading-relaxed" style={{ color: '#94a3b8' }}>
            {desc
              ? (expanded ? desc : desc.slice(0, LIMIT) + (isLong ? '…' : ''))
              : <span style={{ color: '#2d3a4a', fontStyle: 'italic' }}>No description</span>
            }
          </p>
          {isLong && (
            <button
              onClick={() => setExpanded(p => !p)}
              className="text-xs mt-1 transition-all"
              style={{ color: '#6366f1' }}
              onMouseEnter={e => e.currentTarget.style.color = '#a5b4fc'}
              onMouseLeave={e => e.currentTarget.style.color = '#6366f1'}
            >
              {expanded ? 'See less' : 'See more'}
            </button>
          )}
        </div>
        {item.saved_by && (
          <div className="flex items-center gap-1.5">
            <User size={10} style={{ color: '#4f46e5' }} />
            <span className="text-xs" style={{ color: '#6366f1' }}>{item.saved_by}</span>
          </div>
        )}
        <div
          className="flex items-center justify-between pt-2.5 mt-auto"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <button
            onClick={onComment}
            className="flex items-center gap-1 px-2 py-1 rounded-lg transition-all"
            style={{ color: commentCount > 0 ? '#6366f1' : '#3d4a5c' }}
            title="Comments"
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.1)'; e.currentTarget.style.color = '#818cf8' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = commentCount > 0 ? '#6366f1' : '#3d4a5c' }}
          >
            <MessageCircle size={13} />
            {commentCount > 0 && <span className="text-xs font-medium">{commentCount}</span>}
          </button>
          <div className="flex items-center gap-0.5">
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg transition-all"
              style={{ color: copied ? '#10b981' : '#3d4a5c' }}
              title="Copy link"
              onMouseEnter={e => { if (!copied) { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#e2e8f0' } }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; if (!copied) e.currentTarget.style.color = '#3d4a5c' }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg transition-all"
              style={{ color: '#3d4a5c' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#e2e8f0' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3d4a5c' }}
            >
              <ExternalLink size={14} />
            </a>
            {isOwner && (
              <>
                <button
                  onClick={() => onTogglePrivacy(item.id, item.is_public)}
                  className="p-1.5 rounded-lg transition-all"
                  style={{ color: !item.is_public ? '#f59e0b' : '#3d4a5c' }}
                  title={item.is_public ? 'Make private' : 'Make public'}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(245,158,11,0.1)'; e.currentTarget.style.color = '#f59e0b' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = !item.is_public ? '#f59e0b' : '#3d4a5c' }}
                >
                  {item.is_public ? <LockOpen size={14} /> : <Lock size={14} />}
                </button>
                <button
                  onClick={() => onEdit(item)}
                  className="p-1.5 rounded-lg transition-all"
                  style={{ color: '#3d4a5c' }}
                  title="Edit"
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(99,102,241,0.12)'; e.currentTarget.style.color = '#818cf8' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3d4a5c' }}
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => onDelete(item.id)}
                  className="p-1.5 rounded-lg transition-all"
                  style={{ color: '#3d4a5c' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)'; e.currentTarget.style.color = '#f87171' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3d4a5c' }}
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
