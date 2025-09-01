import { motion, AnimatePresence } from 'framer-motion'

export default function SummaryModal({ open, onClose, summary }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/60"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="glass rounded-2xl p-6 w-[95vw] max-w-lg"
          >
            <h3 className="text-xl font-bold">Pack Summary</h3>
            <div className="mt-3 text-sm opacity-90">
              <div>New cards: <b>{summary?.added?.length || 0}</b></div>
              <div>Duplicates converted: <b>{summary?.dupes || 0}</b></div>
              <div>Coins gained from dupes: <b>{summary?.coinsGained || 0}</b></div>
            </div>
            <div className="mt-4 flex justify-end">
              <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-600 hover:bg-slate-700">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
