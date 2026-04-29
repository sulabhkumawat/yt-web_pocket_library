import { useEffect } from 'react'

export default function Toast({ message, onClose, action }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 5000)

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fadeUp">
      <div className="flex items-center gap-4 px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 shadow-xl">
        
        <span className="text-sm text-white">{message}</span>

        {action && (
          <button
            onClick={action.onClick}
            className="text-sm font-semibold text-indigo-400 hover:underline"
          >
            {action.label}
          </button>
        )}

        <button onClick={onClose} className="text-zinc-500 hover:text-white">
          ✕
        </button>

      </div>
    </div>
  )
}