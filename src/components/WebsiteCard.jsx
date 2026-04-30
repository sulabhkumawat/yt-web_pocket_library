import { User } from 'lucide-react'

export default function WebsiteCard({ item, onDelete, userId }) {
  const isOwner = item.user_id === userId

  return (
    <div className="group glass rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl">

      <p className="font-semibold text-white mb-1 truncate">
        {new URL(item.url).hostname}
      </p>

      <p className="text-sm text-zinc-400 mb-3 line-clamp-2">
        {item.description || 'No description'}
      </p>

      {item.saved_by && (
        <div className="flex items-center gap-1.5 mb-3">
          <User size={10} style={{ color: '#4f46e5' }} />
          <span className="text-xs" style={{ color: '#6366f1' }}>{item.saved_by}</span>
        </div>
      )}

      <div className="flex justify-between items-center text-xs text-zinc-500">
        <span>{new Date(item.created_at).toDateString()}</span>

        {isOwner && (
          <button
            onClick={() => onDelete(item.id)}
            className="opacity-0 group-hover:opacity-100 transition hover:text-red-400"
          >
            Delete
          </button>
        )}
      </div>

    </div>
  )
}
