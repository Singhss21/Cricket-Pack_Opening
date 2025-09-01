import { useStore, actions } from '../store/useStore'
import { motion } from 'framer-motion'

export default function Header() {
  const coins = useStore(s => s.coins)
  const muted = useStore(s => s.muted)
  return (
    <div className="w-full flex items-center justify-between p-4 md:p-6 glass rounded-2xl mt-4 shadow-glow">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-amber-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent"
      >
        Cricket Pack Opening
      </motion.h1>
      <div className="flex items-center gap-3">
        <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 flex items-center gap-2">
          <span className="text-amber-300 font-semibold">Coins</span>
          <span className="font-bold">{coins}</span>
        </div>
        <button
          onClick={actions.toggleMute}
          className="px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-600 hover:bg-slate-700"
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  )
}
