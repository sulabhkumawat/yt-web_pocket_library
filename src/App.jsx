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
//   const filtered = activeFilter
//     ? items.filter(i => i.category === activeFilter)
//     : items

//   return (
//     <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">

//       {/* BACKGROUND GLOW */}
//       <div className="absolute inset-0 pointer-events-none -z-10">
//         <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full"/>
//         <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-pink-500/10 blur-[120px] rounded-full"/>
//       </div>

//       {/* HEADER */}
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

//         {/* TABS */}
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

//         {/* FILTERS (FIXED) */}
//         <div className="flex flex-wrap gap-2 mb-8 items-center">
//           <SlidersHorizontal size={14} className="text-zinc-500"/>

//           {/* ALL BUTTON */}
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

//           {/* CATEGORY BUTTONS */}
//           {CATEGORIES.map(cat => {
//             const isActive = activeFilter === cat.id

//             return (
//               <button
//                 key={cat.id}
//                 onClick={() => setActiveFilter(isActive ? null : cat.id)}
//                 className={`px-3 py-1.5 rounded-full text-xs border transition ${
//                   isActive
//                     ? 'text-white'
//                     : 'bg-zinc-800 text-zinc-400 border-transparent hover:bg-zinc-700'
//                 }`}
//                 style={
//                   isActive
//                     ? {
//                         backgroundColor: `${cat.color}20`, // transparent bg
//                         borderColor: cat.color,
//                         boxShadow: `0 0 12px ${cat.color}40`,
//                       }
//                     : {}
//                 }
//               >
//                 {cat.label}
//               </button>
//             )
//           })}
//         </div>

//         {/* CONTENT */}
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

//       {/* MODAL */}
//       {showModal && (
//         <Modal onClose={() => setShowModal(false)}>
//           <AddForm type={activeTab} onAdd={handleAdd}/>
//         </Modal>
//       )}
//     </div>
//   )
// }

// import { useState, useEffect, useCallback } from 'react'
// import { Plus, PlayCircle, Globe, BookMarked, X, SlidersHorizontal } from 'lucide-react'
// import { supabase } from './lib/supabase'
// import { CATEGORIES } from './lib/categories'
// import YoutubeCard from './components/YoutubeCard'
// import WebsiteCard from './components/WebsiteCard'
// import Modal from './components/Modal'
// import AddForm from './components/AddForm'
// import EmptyState from './components/EmptyState'

// const TABS = [
//   { id: 'youtube', label: 'YouTube', icon: PlayCircle, color: '#ef4444' },
//   { id: 'websites', label: 'Websites', icon: Globe, color: '#6366f1' },
// ]

// export default function App() {
//   const [activeTab, setActiveTab] = useState('youtube')
//   const [youtubeLinks, setYoutubeLinks] = useState([])
//   const [websites, setWebsites] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [saving, setSaving] = useState(false)
//   const [showModal, setShowModal] = useState(false)
//   const [activeFilter, setActiveFilter] = useState(null)
//   const [error, setError] = useState(null)

//   const fetchAll = useCallback(async () => {
//     setLoading(true)
//     setError(null)

//     const [ytRes, wsRes] = await Promise.all([
//       supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
//       supabase.from('websites').select('*').order('created_at', { ascending: false }),
//     ])

//     if (ytRes.error) setError(ytRes.error.message)
//     else setYoutubeLinks(ytRes.data)

//     if (wsRes.error) setError(wsRes.error.message)
//     else setWebsites(wsRes.data)

//     setLoading(false)
//   }, [])

//   useEffect(() => {
//     fetchAll()
//   }, [fetchAll])

//   const handleAdd = async ({ url, description, category }) => {
//     setSaving(true)
//     const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'

//     const { error } = await supabase.from(table).insert([
//       { url, description, category: category || null }
//     ])

//     if (error) {
//       setError(error.message)
//     } else {
//       setShowModal(false)
//       await fetchAll()
//     }

//     setSaving(false)
//   }

//   // ✅ FIXED DELETE FUNCTION
//   const handleDelete = async (id, type) => {
//     const table = type === 'youtube' ? 'youtube_links' : 'websites'

//     console.log("Deleting from:", table, "ID:", id)

//     const { error } = await supabase
//       .from(table)
//       .delete()
//       .eq('id', id)

//     if (error) {
//       console.error("Delete error:", error.message)
//       setError(error.message)
//     } else {
//       console.log("Deleted successfully")
//       await fetchAll()
//     }
//   }

//   const currentItems = activeTab === 'youtube' ? youtubeLinks : websites

//   const filtered = activeFilter
//     ? currentItems.filter((i) => i.category === activeFilter)
//     : currentItems

//   const activeTabInfo = TABS.find((t) => t.id === activeTab)

//   const categoryCounts = CATEGORIES.reduce((acc, cat) => {
//     acc[cat.id] = currentItems.filter((i) => i.category === cat.id).length
//     return acc
//   }, {})

//   const btnBg = activeTab === 'youtube'
//     ? 'linear-gradient(135deg, #ef4444, #dc2626)'
//     : 'linear-gradient(135deg, #6366f1, #4f46e5)'

//   const btnGlow = activeTab === 'youtube'
//     ? '0 4px 20px rgba(239,68,68,0.4)'
//     : '0 4px 20px rgba(99,102,241,0.4)'

//   return (
//     <div className="min-h-screen bg-[#07070d] relative">

//       {/* HEADER */}
//       <header className="sticky top-0 z-40 px-8 lg:px-12 py-5 backdrop-blur-xl border-b border-white/5">
//         <div className="max-w-[1400px] mx-auto flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-500 shadow-lg">
//               <BookMarked size={16} className="text-white" />
//             </div>
//             <div>
//               <p className="font-bold text-lg">LinkVault</p>
//               <p className="text-xs text-zinc-500">your personal library</p>
//             </div>
//           </div>

//           <button
//             onClick={() => setShowModal(true)}
//             className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition hover:opacity-90"
//             style={{ background: btnBg, boxShadow: btnGlow }}
//           >
//             <Plus size={15} />
//             Add {activeTab === 'youtube' ? 'Video' : 'Website'}
//           </button>
//         </div>
//       </header>

//       <main className="max-w-[1400px] mx-auto px-8 lg:px-12 py-14 lg:py-16">

//         {/* ERROR */}
//         {error && (
//           <div className="mb-6 px-4 py-3 rounded-xl text-sm flex justify-between bg-red-900/30 border border-red-700 text-red-300">
//             <span>{error}</span>
//             <button onClick={() => setError(null)}>
//               <X size={14} />
//             </button>
//           </div>
//         )}

//         {/* TABS */}
//         <div className="flex gap-6 border-b border-white/5 mb-8">
//           {TABS.map((tab) => {
//             const Icon = tab.icon
//             const isActive = activeTab === tab.id
//             const count = tab.id === 'youtube' ? youtubeLinks.length : websites.length

//             return (
//               <button
//                 key={tab.id}
//                 onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
//                 className={`flex items-center gap-2 pb-3 text-sm font-semibold ${
//                   isActive
//                     ? 'text-white border-b-2 border-white'
//                     : 'text-zinc-500 hover:text-white'
//                 }`}
//               >
//                 <Icon size={16} />
//                 {tab.label}
//                 <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded-full">
//                   {count}
//                 </span>
//               </button>
//             )
//           })}
//         </div>

//         {/* FILTERS */}
//         <div className="flex flex-wrap gap-2 mb-10 items-center">
//           <SlidersHorizontal size={14} className="text-zinc-500" />

//           <button
//             onClick={() => setActiveFilter(null)}
//             className={`px-3 py-1.5 rounded-full text-xs ${
//               activeFilter === null
//                 ? 'bg-white text-black'
//                 : 'bg-zinc-800 text-zinc-400'
//             }`}
//           >
//             All ({currentItems.length})
//           </button>

//           {CATEGORIES.map((cat) => {
//             const isActive = activeFilter === cat.id
//             return (
//               <button
//                 key={cat.id}
//                 onClick={() => setActiveFilter(isActive ? null : cat.id)}
//                 className="px-3 py-1.5 rounded-full text-xs border transition"
//                 style={
//                   isActive
//                     ? {
//                         backgroundColor: `${cat.color}20`,
//                         borderColor: cat.color,
//                         color: 'white',
//                       }
//                     : {
//                         background: '#18181b',
//                         color: '#71717a',
//                         borderColor: 'transparent',
//                       }
//                 }
//               >
//                 {cat.label}
//               </button>
//             )
//           })}
//         </div>

//         {/* CONTENT */}
//         {loading ? (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <div key={i} className="h-56 bg-zinc-800/40 rounded-xl animate-pulse" />
//             ))}
//           </div>
//         ) : filtered.length === 0 ? (
//           <EmptyState message="Nothing here yet" />
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
//             {filtered.map((item) =>
//               activeTab === 'youtube' ? (
//                 <YoutubeCard
//                   key={item.id}
//                   item={item}
//                   onDelete={(id) => handleDelete(id, 'youtube')}
//                 />
//               ) : (
//                 <WebsiteCard
//                   key={item.id}
//                   item={item}
//                   onDelete={(id) => handleDelete(id, 'websites')}
//                 />
//               )
//             )}
//           </div>
//         )}

//       </main>

//       {/* MODAL */}
//       {showModal && (
//         <Modal
//           title={`Add ${activeTab === 'youtube' ? 'YouTube Video' : 'Website'}`}
//           onClose={() => setShowModal(false)}
//         >
//           <AddForm type={activeTab} onAdd={handleAdd} loading={saving} />
//         </Modal>
//       )}
//     </div>
//   )
// }

import { useState, useEffect, useCallback } from 'react'
import { Plus, PlayCircle, Globe, BookMarked, X, SlidersHorizontal } from 'lucide-react'
import { supabase } from './lib/supabase'
import { CATEGORIES } from './lib/categories'
import YoutubeCard from './components/YoutubeCard'
import WebsiteCard from './components/WebsiteCard'
import Modal from './components/Modal'
import AddForm from './components/AddForm'
import EmptyState from './components/EmptyState'
import Toast from './components/Toast'

const TABS = [
  { id: 'youtube', label: 'YouTube', icon: PlayCircle },
  { id: 'websites', label: 'Websites', icon: Globe },
]

export default function App() {

  // ✅ FIXED: hooks inside component
  const [toast, setToast] = useState(null)
  const [lastDeleted, setLastDeleted] = useState(null)

  const [activeTab, setActiveTab] = useState('youtube')
  const [youtubeLinks, setYoutubeLinks] = useState([])
  const [websites, setWebsites] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [activeFilter, setActiveFilter] = useState(null)
  const [error, setError] = useState(null)

  // ================= FETCH =================
  const fetchAll = useCallback(async () => {
    setLoading(true)
    setError(null)

    const [ytRes, wsRes] = await Promise.all([
      supabase.from('youtube_links').select('*').order('created_at', { ascending: false }),
      supabase.from('websites').select('*').order('created_at', { ascending: false }),
    ])

    if (ytRes.error) setError(ytRes.error.message)
    else setYoutubeLinks(ytRes.data)

    if (wsRes.error) setError(wsRes.error.message)
    else setWebsites(wsRes.data)

    setLoading(false)
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  // ================= ADD =================
  const handleAdd = async ({ url, description, category }) => {
    setSaving(true)
    const table = activeTab === 'youtube' ? 'youtube_links' : 'websites'

    const { error } = await supabase.from(table).insert([
      { url, description, category: category || null }
    ])

    if (error) {
      setError(error.message)
    } else {
      setShowModal(false)
      await fetchAll()
    }

    setSaving(false)
  }

  // ================= DELETE + UNDO =================
  // const handleDelete = async (id, type) => {
  //   const table = type === 'youtube' ? 'youtube_links' : 'websites'

  //   const list = type === 'youtube' ? youtubeLinks : websites
  //   const item = list.find(i => i.id === id)
  //   if (!item) return

  //   // optimistic remove
  //   if (type === 'youtube') {
  //     setYoutubeLinks(prev => prev.filter(i => i.id !== id))
  //   } else {
  //     setWebsites(prev => prev.filter(i => i.id !== id))
  //   }

  //   // store deleted item safely
  //   const deletedItem = { ...item, type }
  //   setLastDeleted(deletedItem)

  //   const { error } = await supabase.from(table).delete().eq('id', id)

  //   if (error) {
  //     setError(error.message)
  //     return
  //   }

  //   // show toast with undo
  //   setToast({
  //     message: "Deleted successfully",
  //     action: {
  //       label: "Undo",
  //       onClick: async () => {
  //         const t = deletedItem.type === 'youtube' ? 'youtube_links' : 'websites'

  //         await supabase.from(t).insert([deletedItem])
  //         setLastDeleted(null)
  //         fetchAll()
  //         setToast(null)
  //       }
  //     }
  //   })
  // }
  const handleDelete = async (id, type) => {
  const table = type === 'youtube' ? 'youtube_links' : 'websites'

  const list = type === 'youtube' ? youtubeLinks : websites
  const item = list.find(i => i.id === id)
  if (!item) return

  // optimistic remove
  if (type === 'youtube') {
    setYoutubeLinks(prev => prev.filter(i => i.id !== id))
  } else {
    setWebsites(prev => prev.filter(i => i.id !== id))
  }

  // store deleted item (NO id dependency)
  const deletedItem = {
    url: item.url,
    description: item.description,
    category: item.category,
    created_at: item.created_at
  }

  const { error } = await supabase.from(table).delete().eq('id', id)

  if (error) {
    setError(error.message)
    return
  }

  // toast with REAL undo
  setToast({
    message: "Deleted successfully",
    action: {
      label: "Undo",
      onClick: async () => {
        try {
          // reinsert WITHOUT id (important)
          const { error: insertError } = await supabase
            .from(table)
            .insert([deletedItem])

          if (insertError) {
            setError(insertError.message)
            return
          }

          // refresh UI
          await fetchAll()
          setToast(null)

        } catch (err) {
          setError("Undo failed")
        }
      }
    }
  })
}

  // ================= FILTER =================
  const currentItems = activeTab === 'youtube' ? youtubeLinks : websites

  const filtered = activeFilter
    ? currentItems.filter((i) => i.category === activeFilter)
    : currentItems

  const categoryCounts = CATEGORIES.reduce((acc, cat) => {
    acc[cat.id] = currentItems.filter((i) => i.category === cat.id).length
    return acc
  }, {})

  // ================= UI =================
  return (
    <div className="min-h-screen bg-[#07070d] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-40 px-8 py-5 border-b border-white/5 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
              <BookMarked size={16} />
            </div>
            <div>
              <p className="font-bold text-lg">LinkVault</p>
              <p className="text-xs text-zinc-500">your personal library</p>
            </div>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 text-sm font-semibold hover:opacity-90 flex items-center gap-2"
          >
            <Plus size={15} />
            Add {activeTab === 'youtube' ? 'Video' : 'Website'}
          </button>

        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-[1400px] mx-auto px-8 py-14">

        {/* ERROR */}
        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl flex justify-between bg-red-900/30 border border-red-700 text-red-300">
            {error}
            <button onClick={() => setError(null)}><X size={14} /></button>
          </div>
        )}

        {/* TABS */}
        <div className="flex gap-6 mb-8 border-b border-white/5">
          {TABS.map(tab => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            const count = tab.id === 'youtube' ? youtubeLinks.length : websites.length

            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setActiveFilter(null) }}
                className={`flex gap-2 pb-3 ${isActive ? 'border-b-2 border-white' : 'text-zinc-500'}`}
              >
                <Icon size={16} />
                {tab.label}
                <span className="text-xs bg-zinc-800 px-2 rounded">{count}</span>
              </button>
            )
          })}
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-10 items-center">
          <SlidersHorizontal size={14} />

          <button onClick={() => setActiveFilter(null)} className="px-3 py-1 rounded bg-white text-black text-xs">
            All ({currentItems.length})
          </button>

          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className="px-3 py-1 text-xs bg-zinc-800 rounded"
            >
              {cat.label} ({categoryCounts[cat.id] || 0})
            </button>
          ))}
        </div>

        {/* CONTENT */}
        {loading ? (
          <p>Loading...</p>
        ) : filtered.length === 0 ? (
          <EmptyState message="Nothing here yet" />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(item =>
              activeTab === 'youtube' ? (
                <YoutubeCard key={item.id} item={item} onDelete={(id) => handleDelete(id, 'youtube')} />
              ) : (
                <WebsiteCard key={item.id} item={item} onDelete={(id) => handleDelete(id, 'websites')} />
              )
            )}
          </div>
        )}

      </main>

      {/* MODAL */}
      {showModal && (
        <Modal title="Add Item" onClose={() => setShowModal(false)}>
          <AddForm type={activeTab} onAdd={handleAdd} loading={saving} />
        </Modal>
      )}

      {/* TOAST */}
      {toast && (
        <Toast
          message={toast.message}
          action={toast.action}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  )
}
