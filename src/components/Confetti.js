export function fireConfetti(duration=1500) {
  let canvas = document.getElementById('confetti-canvas')
  if (!canvas) {
    canvas = document.createElement('canvas')
    canvas.id = 'confetti-canvas'
    document.body.appendChild(canvas)
  }
  const ctx = canvas.getContext('2d')
  const W = canvas.width = window.innerWidth
  const H = canvas.height = window.innerHeight
  const N = 160
  const parts = Array.from({length:N}, () => ({
    x: Math.random()*W, y: Math.random()*-H,
    w: 6+Math.random()*6, h: 8+Math.random()*8,
    vy: 2+Math.random()*4, vx: -1+Math.random()*2,
    rot: Math.random()*Math.PI, vr: -0.1+Math.random()*0.2,
    hue: Math.floor(Math.random()*360)
  }))
  let running = true
  const t0 = performance.now()
  function draw() {
    const t = performance.now() - t0
    if (t > duration) running = false
    ctx.clearRect(0,0,W,H)
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vr
      if (p.y > H) { p.y = -10; p.x = Math.random()*W }
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = `hsl(${p.hue},90%,60%)`
      ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h)
      ctx.restore()
    })
    if (running) requestAnimationFrame(draw)
    else canvas.remove()
  }
  draw()
}
