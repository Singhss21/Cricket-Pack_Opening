export const RARITIES = ['Common','Rare','Epic','Legend']

export const PACKS = {
  Bronze: { price: 200, odds: { Common: 0.70, Rare: 0.25, Epic: 0.045, Legend: 0.005 }, count: 5 },
  Silver: { price: 500, odds: { Common: 0.40, Rare: 0.45, Epic: 0.13, Legend: 0.02 }, count: 5 },
  Gold:   { price: 1200, odds: { Common: 0.20, Rare: 0.50, Epic: 0.25, Legend: 0.05 }, count: 5 },
}

export function pickRarity(odds) {
  const r = Math.random()
  let acc = 0
  for (const rarity of RARITIES) {
    acc += odds[rarity]
    if (r <= acc) return rarity
  }
  return 'Common'
}

export function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function samplePlayers(pool, rarity, n) {
  const filtered = pool.filter(p => p.rarity === rarity)
  if (filtered.length === 0) return []
  const out = []
  const used = new Set()
  while (out.length < n && used.size < filtered.length) {
    const idx = Math.floor(Math.random() * filtered.length)
    if (!used.has(idx)) {
      used.add(idx)
      out.push(filtered[idx])
    }
  }
  return out
}

export function openPack(pool, packName) {
  const pack = PACKS[packName]
  const pulls = []
  for (let i=0; i<pack.count; i++) {
    const rarity = pickRarity(pack.odds)
    // choose one random player of that rarity
    const candidates = pool.filter(p => p.rarity === rarity)
    pulls.push(pickOne(candidates))
  }
  return pulls
}
