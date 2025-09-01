import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Card from './Card'
import SummaryModal from './SummaryModal'
import { PACKS, openPack } from '../utils/rng'
import { useStore, actions } from '../store/useStore'
import Sounder from './Sounder'
import { fireConfetti } from './Confetti'

export default function Opener({ pool }) {
  const [selectedPack, setSelectedPack] = useState(null)
  const [opening, setOpening] = useState(false)
  const [revealed, setRevealed] = useState([false,false,false,false,false])
  const [pulled, setPulled] = useState([])
  const [showSummary, setShowSummary] = useState(false)
  const { play } = Sounder()

  const coins = useStore(s => s.coins)
  const lastOpenSummary = useStore(s => s.lastOpenSummary)

  useEffect(() => {
    if (pulled.some(c => c?.rarity === 'Legend')) fireConfetti(1800)
  }, [pulled])

  const canOpen = selectedPack && coins >= PACKS[selectedPack].price && !opening

  const startOpen = () => {
    if (!selectedPack) return
    const cost = PACKS[selectedPack].price
    actions.spendCoins(cost)
    setOpening(true)
    setRevealed([false,false,false,false,false])
    setPulled([])
    // Cinematic: shake -> glow -> reveal stagger
    play('open')
    setTimeout(() => {
      const cards = openPack(pool, selectedPack)
      setPulled(cards)
      // Auto-stagger reveal
      cards.forEach((c, i) => {
        setTimeout(() => {
          setRevealed((r) => {
            const nr = [...r]; nr[i] = true; return nr
          })
          play('flip')
          if (c.rarity === 'Legend' || c.rarity === 'Epic') play('rare')
        }, 700 + i*500)
      })
      // Push to inventory & show summary a bit later
      setTimeout(() => {
        actions.addToInventory(cards)
        setShowSummary(true)
      }, 700 + cards.length*500 + 400)
      setOpening(false)
    }, 900)
  }

  const revealAll = () => {
    setRevealed([true,true,true,true,true])
  }

  const rareHit = useMemo(() => pulled.find(c => c?.rarity === 'Legend' || c?.rarity === 'Epic'), [pulled])

  return (
    <div className="glass rounded-2xl p-4 md:p-6 mt-6">
      <div className="flex items-center gap-3">
        <select value={selectedPack || ''} onChange={e=>setSelectedPack(e.target.value || null)} className="px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-700">
          <option value="">Select Pack</option>
          {Object.keys(PACKS).map(p => <option key={p}>{p}</option>)}
        </select>
        <button onClick={startOpen} disabled={!canOpen}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-cyan-300/30 hover:from-emerald-500/30 hover:to-cyan-500/30 disabled:opacity-50">
          Open Pack
        </button>
        <button onClick={revealAll} className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-600 hover:bg-slate-700">
          Reveal All
        </button>
        {selectedPack && <span className="text-sm opacity-80">Price: ₹ {PACKS[selectedPack].price}</span>}
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4 place-items-center">
        {Array.from({length:5}).map((_, i) => (
          <div key={i}>
            {pulled[i] ? (
              <Card
                card={pulled[i]}
                flipped={revealed[i]}
                onFlip={() => setRevealed(r => { const nr=[...r]; nr[i]=true; return nr })}
                highlight={rareHit && (pulled[i].id === rareHit.id)}
              />
            ) : (
              <div className="w-[190px] h-[280px] md:w-[220px] md:h-[320px] rounded-2xl glass border border-slate-700 grid place-items-center text-slate-400">?</div>
            )}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {rareHit && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="mt-4 text-center text-amber-300"
          >
            ✨ Rare pull detected: <b>{rareHit.name}</b> ({rareHit.rarity})
          </motion.div>
        )}
      </AnimatePresence>

      <SummaryModal open={showSummary} onClose={() => setShowSummary(false)} summary={lastOpenSummary} />
    </div>
  )
}
