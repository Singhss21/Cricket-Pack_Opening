import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function Card({ card, onFlip, flipped=false, highlight=false }) {
  const rarityClass = {
    Common: 'card-common',
    Rare: 'card-rare',
    Epic: 'card-epic',
    Legend: 'card-legend',
  }[card.rarity] || 'card-common'

  const borderClass = 'metallic rounded-2xl p-[2px] bg-gradient-to-br from-white/10 to-white/0'
  return (
    <motion.div layout className={clsx('flip rounded-2xl', highlight && 'shadow-glow')}>
      <div className={clsx('flip-inner', flipped && 'flip-flipped')}>
        {/* Front (pack back) */}
        <div className={clsx('flip-front w-[190px] h-[280px] md:w-[220px] md:h-[320px] rounded-2xl glass flex items-center justify-center text-slate-300 border border-slate-600 drop-shadow-card')}>
          <button onClick={onFlip} className="text-lg font-semibold opacity-90 hover:opacity-100">Flip ▶</button>
        </div>
        {/* Back (revealed card) */}
        <div className={clsx('flip-back w-[190px] h-[280px] md:w-[220px] md:h-[320px] rounded-2xl drop-shadow-card overflow-hidden relative', rarityClass, borderClass)}>
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/40 to-transparent" />
          <div className="relative h-full p-3 flex flex-col">
            <div className="flex items-center justify-between text-xs opacity-90">
              <span className="uppercase tracking-wide">{card.team}</span>
              <span className="font-bold">{card.rating}</span>
            </div>
            <div className="mt-2 flex-1 flex items-center justify-center">
              {card.photoUrl ? (
                <img src={card.photoUrl} alt={card.name} className="w-24 h-24 object-cover rounded-xl border border-white/20" />
              ) : (
                <div className="w-24 h-24 rounded-xl border border-white/20 grid place-items-center bg-white/5">
                  <span className="text-3xl">{card.name.split(' ').map(s=>s[0]).join('')}</span>
                </div>
              )}
            </div>
            <div>
              <div className="text-lg font-bold">{card.name}</div>
              <div className="text-xs opacity-90">{card.role} • {card.rarity}</div>
              <div className="mt-2 grid grid-cols-3 gap-1 text-[10px] opacity-90">
                <div>BAT {card.stats.batPower}</div>
                <div>BOWL {card.stats.bowlSkill}</div>
                <div>FLD {card.stats.fielding}</div>
                <div>PACE {card.stats.pace}</div>
                <div>SPIN {card.stats.spin}</div>
                <div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
