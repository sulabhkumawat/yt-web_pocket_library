import { useState } from 'react'
import { Plus, Globe, Lock } from 'lucide-react'
import { CATEGORIES } from '../lib/categories'

export default function AddForm({ type, onAdd, loading }) {
  const [url, setUrl] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('')
  const [isPublic, setIsPublic] = useState(true)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!url.trim()) return
    await onAdd({ url: url.trim(), description: description.trim(), category: category || null, isPublic })
    setUrl('')
    setDescription('')
    setCategory('')
    setIsPublic(true)
  }

  const accentColor = type === 'youtube' ? '#ef4444' : '#6366f1'
  const btnGradient = type === 'youtube'
    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
    : 'linear-gradient(135deg, #6366f1, #4f46e5)'
  const placeholder = type === 'youtube' ? 'https://youtube.com/watch?v=...' : 'https://example.com'

  const inputBase = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#f0f0f8',
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: '#94a3b8' }}>
          {type === 'youtube' ? 'YouTube URL' : 'Website URL'}{' '}
          <span style={{ color: '#f87171' }}>*</span>
        </label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all"
          style={{ ...inputBase, '::placeholder': { color: '#2d3a4a' } }}
          onFocus={(e) => {
            e.target.style.borderColor = `${accentColor}80`
            e.target.style.boxShadow = `0 0 0 3px ${accentColor}18`
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255,255,255,0.08)'
            e.target.style.boxShadow = 'none'
          }}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2.5" style={{ color: '#94a3b8' }}>
          Category
        </label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(isSelected ? '' : cat.id)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-90"
                style={{
                  background: isSelected ? cat.color : 'rgba(255,255,255,0.04)',
                  color: isSelected ? '#fff' : '#4a5568',
                  border: isSelected ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isSelected ? `0 2px 14px ${cat.color}40` : 'none',
                }}
              >
                {cat.label}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: '#94a3b8' }}>
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What's this about?"
          rows={3}
          className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-all resize-none"
          style={inputBase}
          onFocus={(e) => {
            e.target.style.borderColor = `${accentColor}80`
            e.target.style.boxShadow = `0 0 0 3px ${accentColor}18`
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(255,255,255,0.08)'
            e.target.style.boxShadow = 'none'
          }}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2" style={{ color: '#94a3b8' }}>Visibility</label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsPublic(true)}
            className="flex items-center justify-center gap-2 flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all"
            style={isPublic
              ? { background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.4)', color: '#a5b4fc' }
              : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#4a5568' }}
          >
            <Globe size={13} /> Public
          </button>
          <button
            type="button"
            onClick={() => setIsPublic(false)}
            className="flex items-center justify-center gap-2 flex-1 py-2 px-3 rounded-xl text-sm font-medium transition-all"
            style={!isPublic
              ? { background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.35)', color: '#fcd34d' }
              : { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', color: '#4a5568' }}
          >
            <Lock size={13} /> Private
          </button>
        </div>
        {!isPublic && (
          <p className="text-xs mt-2" style={{ color: '#78716c' }}>Only you will see this in the feed.</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading || !url.trim()}
        className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98]"
        style={{
          background: btnGradient,
          color: '#fff',
          boxShadow: `0 4px 18px ${accentColor}35`,
        }}
      >
        <Plus size={15} />
        {loading ? 'Saving...' : `Add ${type === 'youtube' ? 'Video' : 'Website'}`}
      </button>
    </form>
  )
}
