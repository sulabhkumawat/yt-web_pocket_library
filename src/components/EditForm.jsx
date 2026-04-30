import { useState } from 'react'
import { Check } from 'lucide-react'
import { CATEGORIES } from '../lib/categories'

export default function EditForm({ item, type, onEdit, onCancel, loading }) {
  const [description, setDescription] = useState(item.description || '')
  const [category, setCategory] = useState(item.category || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onEdit({ id: item.id, description: description.trim(), category: category || null })
  }

  const accentColor = type === 'youtube' ? '#ef4444' : '#6366f1'
  const btnGradient = type === 'youtube'
    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
    : 'linear-gradient(135deg, #6366f1, #4f46e5)'

  const inputBase = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.08)',
    color: '#f0f0f8',
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-xs font-semibold mb-1.5" style={{ color: '#94a3b8' }}>URL</label>
        <p className="text-sm truncate px-3.5 py-2.5 rounded-xl" style={{ ...inputBase, color: '#4a5568' }}>
          {item.url}
        </p>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-2.5" style={{ color: '#94a3b8' }}>Category</label>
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
        <label className="block text-xs font-semibold mb-2" style={{ color: '#94a3b8' }}>Description</label>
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

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all hover:opacity-80"
          style={{ background: 'rgba(255,255,255,0.06)', color: '#94a3b8' }}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98]"
          style={{ background: btnGradient, color: '#fff', boxShadow: `0 4px 18px ${accentColor}35` }}
        >
          <Check size={15} />
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </form>
  )
}
