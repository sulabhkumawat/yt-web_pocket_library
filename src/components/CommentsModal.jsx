import { useState, useEffect, useRef } from 'react'
import { X, Send, Trash2, MessageCircle } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function CommentsModal({ item, type, user, onClose, onCountChange }) {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  const displayName = user.user_metadata?.name || user.email?.split('@')[0]

  const fetchComments = async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('content_id', item.id)
      .eq('content_type', type)
      .order('created_at', { ascending: true })

    if (!error) {
      setComments(data)
      onCountChange(item.id, data.length)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchComments()
  }, [item.id])

  useEffect(() => {
    if (!loading) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [comments, loading])

  useEffect(() => {
    inputRef.current?.focus()
  }, [loading])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim() || submitting) return
    setSubmitting(true)

    const commentText = text.trim()

    const { error } = await supabase.from('comments').insert([{
      content_id: item.id,
      content_type: type,
      user_id: user.id,
      saved_by: displayName,
      comment_text: commentText,
    }])

    if (!error) {
      setText('')
      await fetchComments()

      // notify the content owner (skip if commenting on own content)
      if (item.user_id && item.user_id !== user.id) {
        await supabase.from('notifications').insert([{
          user_id: item.user_id,
          actor_name: displayName,
          content_id: item.id,
          content_type: type,
          content_url: item.url,
          content_desc: item.description || null,
          comment_text: commentText,
        }])
      }
    }
    setSubmitting(false)
  }

  const handleDelete = async (commentId) => {
    await supabase.from('comments').delete().eq('id', commentId)
    await fetchComments()
  }

  let title = item.description
  if (!title) {
    try {
      title = type === 'youtube'
        ? item.url
        : new URL(item.url).hostname
    } catch { title = item.url }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(14px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="w-full max-w-md flex flex-col animate-fadeUp"
        style={{
          background: '#111119',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          maxHeight: '80vh',
          boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between px-5 py-4 shrink-0"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex-1 min-w-0 pr-3">
            <div className="flex items-center gap-1.5 mb-0.5">
              <MessageCircle size={12} style={{ color: '#6366f1', flexShrink: 0 }} />
              <span className="text-xs font-semibold" style={{ color: '#6366f1' }}>Comments</span>
            </div>
            <p className="text-sm font-medium text-white truncate">{title}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-all shrink-0"
            style={{ color: '#3d4a5c' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#e2e8f0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3d4a5c' }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Comments list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
          {loading ? (
            <div className="flex items-center justify-center py-10">
              <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : comments.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
              <MessageCircle size={30} style={{ color: '#1a1a28' }} />
              <p className="text-sm" style={{ color: '#2d3a4a' }}>No comments yet — be the first!</p>
            </div>
          ) : (
            comments.map(c => {
              const isOwn = c.user_id === user.id
              const initial = c.saved_by?.[0]?.toUpperCase() ?? '?'
              const date = new Date(c.created_at).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric',
              })
              return (
                <div key={c.id} className="flex gap-3 group">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                    style={{
                      background: isOwn ? 'rgba(79,70,229,0.25)' : 'rgba(255,255,255,0.05)',
                      color: isOwn ? '#818cf8' : '#6b7280',
                      border: isOwn ? '1px solid rgba(99,102,241,0.3)' : '1px solid rgba(255,255,255,0.06)',
                    }}
                  >
                    {initial}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold" style={{ color: isOwn ? '#a5b4fc' : '#e2e8f0' }}>
                        {c.saved_by}
                        {isOwn && <span className="ml-1.5 text-xs font-normal" style={{ color: '#3d4a5c' }}>you</span>}
                      </span>
                      <span className="text-xs" style={{ color: '#2d3a4a' }}>{date}</span>
                    </div>
                    <p className="text-sm mt-0.5 leading-relaxed break-words" style={{ color: '#94a3b8' }}>
                      {c.comment_text}
                    </p>
                  </div>
                  {isOwn && (
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded transition-all self-start mt-0.5 shrink-0"
                      style={{ color: '#3d4a5c' }}
                      title="Delete comment"
                      onMouseEnter={e => { e.currentTarget.style.color = '#f87171' }}
                      onMouseLeave={e => { e.currentTarget.style.color = '#3d4a5c' }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              )
            })
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-4 shrink-0"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: 'rgba(79,70,229,0.25)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}
          >
            {displayName?.[0]?.toUpperCase() ?? '?'}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) handleSubmit(e) }}
            placeholder="Write a comment…"
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: '#e2e8f0' }}
            maxLength={500}
          />
          <button
            type="submit"
            disabled={submitting || !text.trim()}
            className="p-2 rounded-xl transition-all disabled:opacity-25 hover:opacity-80 active:scale-95"
            style={{ background: '#4f46e5', color: '#fff' }}
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  )
}
