export default function WebsiteCard({ item, onDelete, userId }) {
  const isOwner = item.user_id === userId

  return (
    <div className="group glass rounded-2xl p-5 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl">

      <p className="font-semibold text-white mb-1 truncate">
        {new URL(item.url).hostname}
      </p>

      <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
        {item.description || 'No description'}
      </p>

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
