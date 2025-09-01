import { PACKS } from '../utils/rng'
import { motion } from 'framer-motion'

const rarityColors = {
  Common: 'text-slate-300',
  Rare: 'text-sky-300',
  Epic: 'text-violet-300',
  Legend: 'text-amber-300',
}

export default function PackSelector({ onSelect }) {
  return (
    <div className="grid md:grid-cols-3 gap-4 md:gap-6 mt-6">
      {Object.entries(PACKS).map(([name, cfg], i) => (
        <motion.button
          key={name}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(name)}
          className="glass rounded-2xl p-5 sheen text-left shadow-glow"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">{name} Pack</h3>
            <span className="px-2 py-1 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-300 text-sm">₹ {cfg.price}</span>
          </div>
          <p className="mt-2 text-sm text-slate-300/90">Contains {cfg.count} players.</p>
          <div className="mt-3 text-xs">
            <details>
              <summary className="cursor-pointer opacity-90 hover:opacity-100">Odds</summary>
              <div className="mt-2 space-y-1">
                {Object.entries(cfg.odds).map(([rarity, prob]) => (
                  <div className="flex items-center justify-between" key={rarity}>
                    <span className={rarityColors[rarity]}>{rarity}</span>
                    <span>{(prob*100).toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </motion.button>
      ))}
    </div>
  )
}
