// import { useState, useEffect, useCallback } from 'react'
// import { Plus, PlayCircle, Globe, BookMarked, SlidersHorizontal } from 'lucide-react'
// import { supabase } from './lib/supabase'
// import { CATEGORIES } from './lib/categories'
// import YoutubeCard from './components/YoutubeCard'
// import WebsiteCard from './components/WebsiteCard'
// import Modal from './components/Modal'
// import AddForm from './components/AddForm'
// import EmptyState from './components/EmptyState'

// const TABS = [
//   { id: 'youtube', label: 'YouTube', icon: PlayCircle },
//   { id: 'websites', label: 'Websites', icon: Globe },
// ]

// export default function App() {
//   const [activeTab, setActiveTab] = useState('youtube')
//   const [youtubeLinks, setYoutubeLinks] = useState([])
//   const [websites, setWebsites] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [showModal, setShowModal] = useState(false)
//   const [activeFilter, setActiveFilter] = useState(null)

//   const fetchAll = useCallback(async () => {
//     setLoading(true)
//     const [yt, ws] = await Promise.all([
//       supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
//       supabase.from('websites').select('*').order('created_at', { ascending: false }),
//     ])
//     setYoutubeLinks(yt.data || [])
//     setWebsites(ws.data || [])
//     setLoading(false)
//   }, [])

//   useEffect(() => { fetchAll() }, [fetchAll])

//   const handleAdd = async (data) => {
//     const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
//     await supabase.from(table).insert([data])
//     setShowModal(false)
//     fetchAll()
//   }

//   const handleDelete = async (id, type) => {
//     const table = type === 'youtube' ? 'youtube_links' : 'websites'
//     await supabase.from(table).delete().eq('id', id)
//     fetchAll()
//   }

//   const items = activeTab === 'youtube' ? youtubeLinks : websites
//   const filtered = activeFilter ? items.filter(i => i.category === activeFilter) : items

//   return (
//     <div className="min-h-screen bg-zinc-950">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 backdrop-blur border-b border-white/5">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
//           <div className="flex items-center gap-3">
//             <div className="w-9 h-9 rounded-xl bg-indigo-500 flex items-center justify-center">
//               <BookMarked size={16} className="text-white"/>
//             </div>
//             <div>
//               <p className="font-bold text-lg">LinkVault</p>
//               <p className="text-xs text-zinc-500">your personal library</p>
//             </div>
//           </div>

//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition"
//           >
//             <Plus size={14}/> Add
//           </button>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-6 py-10">

//         {/* TABS */}
//         <div className="flex gap-6 border-b border-white/5 mb-8">
//           {TABS.map(tab => {
//             const Icon = tab.icon
//             const active = activeTab === tab.id
//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
//                 className={`flex items-center gap-2 pb-3 text-sm font-medium transition
//                 ${active ? 'text-white border-b-2 border-indigo-500' : 'text-zinc-500 hover:text-white'}`}
//               >
//                 <Icon size={15}/>
//                 {tab.label}
//               </button>
//             )
//           })}
//         </div>

//         {/* FILTERS */}
//         <div className="flex flex-wrap gap-2 mb-8 items-center">
//           <SlidersHorizontal size={14} className="text-zinc-500"/>
//           <button
//             onClick={() => setActiveFilter(null)}
//             className={`px-3 py-1.5 rounded-full text-xs ${activeFilter === null ? 'bg-white text-black' : 'bg-zinc-800 text-zinc-400'}`}
//           >
//             All
//           </button>

//           {CATEGORIES.map(cat => (
//             <button
//               key={cat.id}
//               onClick={() => setActiveFilter(cat.id)}
//               className={`px-3 py-1.5 rounded-full text-xs ${
//                 activeFilter === cat.id
//                   ? 'text-white'
//                   : 'bg-zinc-800 text-zinc-400'
//               }`}
//               style={activeFilter === cat.id ? { background: cat.color } : {}}
//             >
//               {cat.label}
//             </button>
//           ))}
//         </div>

//         {/* CONTENT */}
//         {loading ? (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <div key={i} className="h-52 skeleton"/>
//             ))}
//           </div>
//         ) : filtered.length === 0 ? (
//           <EmptyState message="Nothing here yet" />
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filtered.map(item =>
//               activeTab === 'youtube'
//                 ? <YoutubeCard key={item.id} item={item} onDelete={handleDelete}/>
//                 : <WebsiteCard key={item.id} item={item} onDelete={handleDelete}/>
//             )}
//           </div>
//         )}

//       </main>

//       {showModal && (
//         <Modal onClose={() => setShowModal(false)}>
//           <AddForm type={activeTab} onAdd={handleAdd}/>
//         </Modal>
//       )}
//     </div>
//   )
// }


// import { useState, useEffect, useCallback } from 'react'
// import { Plus, PlayCircle, Globe, BookMarked, SlidersHorizontal } from 'lucide-react'
// import { supabase } from './lib/supabase'
// import { CATEGORIES } from './lib/categories'
// import YoutubeCard from './components/YoutubeCard'
// import WebsiteCard from './components/WebsiteCard'
// import Modal from './components/Modal'
// import AddForm from './components/AddForm'
// import EmptyState from './components/EmptyState'

// const TABS = [
//   { id: 'youtube', label: 'YouTube', icon: PlayCircle, color: 'text-red-400' },
//   { id: 'websites', label: 'Websites', icon: Globe, color: 'text-indigo-400' },
// ]

// export default function App() {
//   const [activeTab, setActiveTab] = useState('youtube')
//   const [youtubeLinks, setYoutubeLinks] = useState([])
//   const [websites, setWebsites] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [showModal, setShowModal] = useState(false)
//   const [activeFilter, setActiveFilter] = useState(null)

//   const fetchAll = useCallback(async () => {
//     setLoading(true)
//     const [yt, ws] = await Promise.all([
//       supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
//       supabase.from('websites').select('*').order('created_at', { ascending: false }),
//     ])
//     setYoutubeLinks(yt.data || [])
//     setWebsites(ws.data || [])
//     setLoading(false)
//   }, [])

//   useEffect(() => { fetchAll() }, [fetchAll])

//   const handleAdd = async (data) => {
//     const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
//     await supabase.from(table).insert([data])
//     setShowModal(false)
//     fetchAll()
//   }

//   const handleDelete = async (id, type) => {
//     const table = type === 'youtube' ? 'youtube_links' : 'websites'
//     await supabase.from(table).delete().eq('id', id)
//     fetchAll()
//   }

//   const items = activeTab === 'youtube' ? youtubeLinks : websites
//   const filtered = activeFilter ? items.filter(i => i.category === activeFilter) : items

//   return (
//     <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">

//       {/* ===== BACKGROUND GLOW ===== */}
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full"/>
//         <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full"/>
//       </div>

//       {/* ===== HEADER ===== */}
//       <header className="sticky top-0 z-40 glass">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
//               <BookMarked size={16} className="text-white"/>
//             </div>
//             <div>
//               <p className="font-bold text-lg tracking-tight">LinkVault</p>
//               <p className="text-xs text-zinc-500">your personal library</p>
//             </div>
//           </div>

//           <button
//             onClick={() => setShowModal(true)}
//             className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg"
//           >
//             <Plus size={14}/> Add
//           </button>

//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-6 py-10 relative z-10">

//         {/* ===== TABS ===== */}
//         <div className="flex gap-6 border-b border-white/5 mb-8">
//           {TABS.map(tab => {
//             const Icon = tab.icon
//             const active = activeTab === tab.id

//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
//                 className={`flex items-center gap-2 pb-3 text-sm font-medium transition ${
//                   active
//                     ? `${tab.color} border-b-2 border-current`
//                     : 'text-zinc-500 hover:text-white'
//                 }`}
//               >
//                 <Icon size={15}/>
//                 {tab.label}
//               </button>
//             )
//           })}
//         </div>

//         {/* ===== FILTERS ===== */}
//         <div className="flex flex-wrap gap-2 mb-8 items-center">
//           <SlidersHorizontal size={14} className="text-zinc-500"/>

//           <button
//             onClick={() => setActiveFilter(null)}
//             className={`px-3 py-1.5 rounded-full text-xs transition ${
//               activeFilter === null
//                 ? 'bg-white text-black'
//                 : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
//             }`}
//           >
//             All
//           </button>

//           {CATEGORIES.map(cat => (
//             <button
//               key={cat.id}
//               onClick={() => setActiveFilter(cat.id)}
//               className="px-3 py-1.5 rounded-full text-xs transition bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
//               style={activeFilter === cat.id ? { background: cat.color, color: 'white' } : {}}
//             >
//               {cat.label}
//             </button>
//           ))}
//         </div>

//         {/* ===== CONTENT ===== */}
//         {loading ? (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <div key={i} className="h-56 skeleton"/>
//             ))}
//           </div>
//         ) : filtered.length === 0 ? (
//           <EmptyState message="Nothing here yet" />
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filtered.map(item =>
//               activeTab === 'youtube'
//                 ? <YoutubeCard key={item.id} item={item} onDelete={handleDelete}/>
//                 : <WebsiteCard key={item.id} item={item} onDelete={handleDelete}/>
//             )}
//           </div>
//         )}

//       </main>

//       {showModal && (
//         <Modal onClose={() => setShowModal(false)}>
//           <AddForm type={activeTab} onAdd={handleAdd}/>
//         </Modal>
//       )}
//     </div>
//   )
// }


import { useState, useEffect, useCallback } from 'react'
import { Plus, PlayCircle, Globe, BookMarked, SlidersHorizontal } from 'lucide-react'
import { supabase } from './lib/supabase'
import { CATEGORIES } from './lib/categories'
import YoutubeCard from './components/YoutubeCard'
import WebsiteCard from './components/WebsiteCard'
import Modal from './components/Modal'
import AddForm from './components/AddForm'
import EmptyState from './components/EmptyState'

const TABS = [
  { id: 'youtube', label: 'YouTube', icon: PlayCircle, color: 'text-red-400' },
  { id: 'websites', label: 'Websites', icon: Globe, color: 'text-indigo-400' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('youtube')
  const [youtubeLinks, setYoutubeLinks] = useState([])
  const [websites, setWebsites] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [activeFilter, setActiveFilter] = useState(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    const [yt, ws] = await Promise.all([
      supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
      supabase.from('websites').select('*').order('created_at', { ascending: false }),
    ])
    setYoutubeLinks(yt.data || [])
    setWebsites(ws.data || [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  const handleAdd = async (data) => {
    const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'
    await supabase.from(table).insert([data])
    setShowModal(false)
    fetchAll()
  }

  const handleDelete = async (id, type) => {
    const table = type === 'youtube' ? 'youtube_links' : 'websites'
    await supabase.from(table).delete().eq('id', id)
    fetchAll()
  }

  const items = activeTab === 'youtube' ? youtubeLinks : websites
  const filtered = activeFilter
    ? items.filter(i => i.category === activeFilter)
    : items

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full"/>
        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full"/>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 glass">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
              <BookMarked size={16} className="text-white"/>
            </div>
            <div>
              <p className="font-bold text-lg tracking-tight">LinkVault</p>
              <p className="text-xs text-zinc-500">your personal library</p>
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg"
          >
            <Plus size={14}/> Add
          </button>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 relative z-10">

        {/* TABS */}
        <div className="flex gap-6 border-b border-white/5 mb-8">
          {TABS.map(tab => {
            const Icon = tab.icon
            const active = activeTab === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
                className={`flex items-center gap-2 pb-3 text-sm font-medium transition ${
                  active
                    ? `${tab.color} border-b-2 border-current`
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                <Icon size={15}/>
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* FILTERS (FIXED) */}
        <div className="flex flex-wrap gap-2 mb-8 items-center">
          <SlidersHorizontal size={14} className="text-zinc-500"/>

          {/* ALL BUTTON */}
          <button
            onClick={() => setActiveFilter(null)}
            className={`px-3 py-1.5 rounded-full text-xs transition ${
              activeFilter === null
                ? 'bg-white text-black'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
          >
            All
          </button>

          {/* CATEGORY BUTTONS */}
          {CATEGORIES.map(cat => {
            const isActive = activeFilter === cat.id

            return (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(isActive ? null : cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs border transition ${
                  isActive
                    ? 'text-white'
                    : 'bg-zinc-800 text-zinc-400 border-transparent hover:bg-zinc-700'
                }`}
                style={
                  isActive
                    ? {
                        backgroundColor: `${cat.color}20`, // transparent bg
                        borderColor: cat.color,
                        boxShadow: `0 0 12px ${cat.color}40`,
                      }
                    : {}
                }
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* CONTENT */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-56 skeleton"/>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState message="Nothing here yet" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(item =>
              activeTab === 'youtube'
                ? <YoutubeCard key={item.id} item={item} onDelete={handleDelete}/>
                : <WebsiteCard key={item.id} item={item} onDelete={handleDelete}/>
            )}
          </div>
        )}

      </main>

      {/* MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <AddForm type={activeTab} onAdd={handleAdd}/>
        </Modal>
      )}
    </div>
  )
}