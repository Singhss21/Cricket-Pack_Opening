import { useMemo, useState } from 'react'
import { useStore } from '../store/useStore'
import Card from './Card'
import { motion } from 'framer-motion'

export default function Collection() {
  const inventory = useStore(s => s.inventory)
  const entries = Object.values(inventory)
  const [q, setQ] = useState('')
  const [rarity, setRarity] = useState('All')
  const [role, setRole] = useState('All')
  const [team, setTeam] = useState('All')

  const cards = entries.map(e => e.card)
  const teams = Array.from(new Set(cards.map(c => c.team))).sort()

  const filtered = useMemo(() => {
    return cards.filter(c =>
      (rarity==='All' || c.rarity===rarity) &&
      (role==='All' || c.role===role) &&
      (team==='All' || c.team===team) &&
      c.name.toLowerCase().includes(q.toLowerCase())
    )
  }, [cards, q, rarity, role, team])

  return (
    <div className="glass rounded-2xl p-4 md:p-6 mt-6">
      <div className="flex flex-col md:flex-row gap-3 md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-bold">My Collection</h2>
          <p className="text-sm opacity-80">{cards.length} unique • {entries.reduce((a,e)=>a+e.count,0)} total cards</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search name..." className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-700" />
          <select value={rarity} onChange={e=>setRarity(e.target.value)} className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-700">
            {['All','Common','Rare','Epic','Legend'].map(r => <option key={r}>{r}</option>)}
          </select>
          <select value={role} onChange={e=>setRole(e.target.value)} className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-700">
            {['All','BAT','BOWL','AR','WK'].map(r => <option key={r}>{r}</option>)}
          </select>
          <select value={team} onChange={e=>setTeam(e.target.value)} className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-700">
            {['All', ...teams].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <motion.div layout className="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(c => (
          <div key={c.id} className="relative">
            <Card card={c} flipped />
            <div className="absolute top-2 right-2 text-xs bg-black/60 rounded-md px-2 py-1 border border-white/10">
              x{inventory[c.id]?.count || 1}
            </div>
          </div>
        ))}
        {filtered.length===0 && <p className="opacity-70">No cards yet. Open some packs!</p>}
      </motion.div>
    </div>
  )
}
