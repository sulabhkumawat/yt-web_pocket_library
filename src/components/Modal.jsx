// import { X } from 'lucide-react'
// import { useEffect } from 'react'

// export default function Modal({ title, onClose, children, accent = '#6366f1' }) {
//   useEffect(() => {
//     const handler = (e) => { if (e.key === 'Escape') onClose() }
//     window.addEventListener('keydown', handler)
//     return () => window.removeEventListener('keydown', handler)
//   }, [onClose])

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4"
//       style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}
//       onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
//     >
//       <div
//         className="modal-content w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
//         style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.08)' }}
//       >
//         {/* Gradient accent line */}
//         <div style={{ height: '2px', background: `linear-gradient(90deg, ${accent}cc, ${accent}44, transparent)` }} />
//         <div
//           className="flex items-center justify-between px-6 py-4"
//           style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
//         >
//           <h2 className="text-base font-semibold" style={{ color: '#f0f0f8' }}>{title}</h2>
//           <button
//             onClick={onClose}
//             className="p-1.5 rounded-lg transition-all"
//             style={{ color: '#3d4a5c' }}
//             onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#f0f0f8' }}
//             onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#3d4a5c' }}
//           >
//             <X size={17} />
//           </button>
//         </div>
//         <div className="px-6 py-5">
//           {children}
//         </div>
//       </div>
//     </div>
//   )
// }


export default function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="glass w-full max-w-lg rounded-2xl p-6 animate-fadeUp">
        {children}
      </div>
    </div>
  )
}