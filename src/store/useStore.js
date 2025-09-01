import { create } from 'zustand'

const persistKey = 'cricket_pack_state_v1'

const defaultState = {
  coins: 2000,
  inventory: {}, // by playerId: { count, card }
  muted: false,
  lastOpenSummary: null,
}

function loadState() {
  try {
    const s = localStorage.getItem(persistKey)
    return s ? JSON.parse(s) : defaultState
  } catch {
    return defaultState
  }
}

export const useStore = create((set, get) => ({
  ...defaultState,
}))

// Initialize from localStorage once on import
const saved = loadState()
useStore.setState(saved)

// Persist on change
useStore.subscribe((state) => {
  localStorage.setItem(persistKey, JSON.stringify(state))
})

// Helper actions
export const actions = {
  addCoins: (n) => useStore.setState((s) => ({ coins: s.coins + n })),
  spendCoins: (n) => useStore.setState((s) => ({ coins: Math.max(0, s.coins - n) })),
  toggleMute: () => useStore.setState((s) => ({ muted: !s.muted })),
  addToInventory: (cards) => {
    useStore.setState((s) => {
      const inv = { ...s.inventory }
      let dupes = 0
      let coinsGained = 0
      const added = []

      for (const c of cards) {
        if (inv[c.id]) {
          inv[c.id] = { ...inv[c.id], count: inv[c.id].count + 1 }
          dupes++
          // Convert duplicate to coins based on rarity
          const bonus = { Common: 20, Rare: 60, Epic: 150, Legend: 400 }[c.rarity] || 10
          coinsGained += bonus
        } else {
          inv[c.id] = { count: 1, card: c }
          added.push(c)
        }
      }

      return {
        inventory: inv,
        coins: s.coins + coinsGained,
        lastOpenSummary: { dupes, coinsGained, added },
      }
    })
  },
  clearProgress: () => useStore.setState(() => ({ ...defaultState })),
}
