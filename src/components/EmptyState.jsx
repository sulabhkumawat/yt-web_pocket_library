export default function EmptyState({ message = "Nothing here yet" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fadeUp">
      
      <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mb-4">
        <span className="text-2xl">📭</span>
      </div>

      <p className="text-lg font-semibold text-white">
        Nothing here yet
      </p>

      <p className="text-sm text-zinc-500 mt-1">
        {message}
      </p>

    </div>
  )
}
