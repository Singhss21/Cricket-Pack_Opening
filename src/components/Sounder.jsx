import { useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'

function beep(ctx, freq=440, duration=0.12, type='sine', gain=0.04) {
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  g.gain.value = gain
  osc.connect(g).connect(ctx.destination)
  osc.start()
  osc.stop(ctx.currentTime + duration)
}

export default function Sounder() {
  const muted = useStore(s => s.muted)
  const ctxRef = useRef(null)

  useEffect(() => {
    if (!ctxRef.current && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext
      if (AC) ctxRef.current = new AC()
    }
  }, [])

  const play = (kind) => {
    if (muted) return
    const ctx = ctxRef.current
    if (!ctx) return
    if (kind === 'open') {
      beep(ctx, 200, 0.12, 'square', 0.06)
      beep(ctx, 300, 0.12, 'square', 0.05)
      beep(ctx, 450, 0.12, 'square', 0.04)
    } else if (kind === 'flip') {
      beep(ctx, 600, 0.06, 'sawtooth', 0.04)
    } else if (kind === 'rare') {
      beep(ctx, 700, 0.14, 'triangle', 0.06)
      setTimeout(() => beep(ctx, 900, 0.16, 'triangle', 0.06), 90)
    }
  }

  return { play }
}
