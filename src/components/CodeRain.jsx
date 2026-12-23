import { useEffect, useRef } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/='
const CW = 8.4
const CH = 13
const PERIOD = 300
const SPEED = 0.018
const ANGLE = -0.55

function pick() {
  return CHARS[(Math.random() * CHARS.length) | 0]
}

export default function CodeRain() {
  const canvasRef = useRef(null)
  const dotsRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const dots = dotsRef.current
    if (!canvas || !dots) return undefined

    const ctx = canvas.getContext('2d')
    const glyphs = document.createElement('canvas')
    const gctx = glyphs.getContext('2d')
    const bands = document.createElement('canvas')
    const bctx = bands.getContext('2d')
    const dctx = dots.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let w = 0
    let h = 0
    let dpr = 1
    let cols = 0
    let rows = 0
    let diag = 0
    let bandGrad = null
    let vignette = null
    let bottomFade = null
    let flakes = []
    let frame = 0
    let lastSwap = 0
    let running = true

    function sizeCanvas(target, context) {
      target.width = Math.floor(w * dpr)
      target.height = Math.floor(h * dpr)
      target.style.width = `${w}px`
      target.style.height = `${h}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawCell(c, r) {
      const x = c * CW
      const y = r * CH
      gctx.clearRect(x, y, CW, CH)
      gctx.fillText(pick(), x, y + 1)
    }

    function makeFlake(top) {
      return {
        x: Math.random() * w,
        y: top ? -10 : Math.random() * h,
        r: 0.8 + Math.random() * 2.2,
        s: 0.3 + Math.random() * 0.9,
        d: Math.random() * Math.PI * 2,
        o: 0.35 + Math.random() * 0.5,
      }
    }

    function resize() {
      const parent = canvas.parentElement
      w = parent?.clientWidth || window.innerWidth
      h = parent?.clientHeight || window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeCanvas(canvas, ctx)
      sizeCanvas(glyphs, gctx)
      sizeCanvas(bands, bctx)
      sizeCanvas(dots, dctx)

      cols = Math.ceil(w / CW) + 1
      rows = Math.ceil(h / CH) + 1
      gctx.font = '500 11px "JetBrains Mono", ui-monospace, Menlo, monospace'
      gctx.textBaseline = 'top'
      gctx.fillStyle = '#c9d0d5'
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) drawCell(c, r)
      }

      diag = Math.hypot(w, h) * 2
      bandGrad = bctx.createLinearGradient(-diag, 0, diag, 0)
      const n = Math.ceil((diag * 2) / PERIOD)
      for (let i = 0; i <= n; i += 1) {
        const p = i / n
        const half = (1 / n) / 2
        bandGrad.addColorStop(p, 'rgba(255,255,255,0)')
        bandGrad.addColorStop(Math.min(1, p + half * 0.55), 'rgba(255,255,255,0.15)')
        bandGrad.addColorStop(Math.min(1, p + half), 'rgba(255,255,255,1)')
        bandGrad.addColorStop(Math.min(1, p + half * 1.45), 'rgba(255,255,255,0.15)')
      }

      vignette = ctx.createRadialGradient(w / 2, h * 0.38, 0, w / 2, h * 0.38, Math.max(w * 0.5, 480))
      vignette.addColorStop(0, 'rgba(0,0,0,0.97)')
      vignette.addColorStop(0.6, 'rgba(0,0,0,0.75)')
      vignette.addColorStop(1, 'rgba(0,0,0,0)')
      bottomFade = ctx.createLinearGradient(0, h * 0.35, 0, h)
      bottomFade.addColorStop(0, 'rgba(0,0,0,0)')
      bottomFade.addColorStop(1, 'rgba(0,0,0,0.92)')

      flakes = Array.from({ length: Math.round((w * h) / 9000) }, () => makeFlake(false))
      draw(performance.now())
      drawDots()
    }

    function draw(t) {
      bctx.globalCompositeOperation = 'source-over'
      bctx.clearRect(0, 0, w, h)
      bctx.save()
      bctx.translate(w / 2, h / 2)
      bctx.rotate(ANGLE)
      bctx.translate(((t * SPEED) % PERIOD) - diag / 2, 0)
      bctx.fillStyle = bandGrad
      bctx.fillRect(-diag, -diag, diag * 2.5, diag * 2)
      bctx.restore()
      bctx.globalCompositeOperation = 'destination-in'
      bctx.drawImage(glyphs, 0, 0, w, h)

      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, w, h)
      ctx.globalAlpha = 0.07
      ctx.drawImage(glyphs, 0, 0, w, h)
      ctx.globalAlpha = 0.26
      ctx.drawImage(bands, 0, 0, w, h)
      ctx.globalAlpha = 1
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = vignette
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = bottomFade
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'
    }

    function drawDots() {
      dctx.clearRect(0, 0, w, h)
      for (const flake of flakes) {
        dctx.beginPath()
        dctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2)
        dctx.fillStyle = `rgba(255,255,255,${flake.o})`
        dctx.fill()
      }
    }

    function tick(t) {
      if (!running) return
      if (!reduce.matches) {
        if (t - lastSwap > 30) {
          lastSwap = t
          const n = Math.max(6, (cols * rows * 0.004) | 0)
          for (let i = 0; i < n; i += 1) {
            drawCell((Math.random() * cols) | 0, (Math.random() * rows) | 0)
          }
        }
        for (const flake of flakes) {
          flake.y += flake.s
          flake.d += 0.01
          flake.x += Math.sin(flake.d) * 0.4
          if (flake.y > h + 5) Object.assign(flake, makeFlake(true))
        }
      }
      draw(t)
      drawDots()
      if (!reduce.matches) frame = requestAnimationFrame(tick)
    }

    let resizeTimer = 0
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(resize, 120)
    }

    resize()
    document.fonts?.ready?.then(resize)
    frame = requestAnimationFrame(tick)
    window.addEventListener('resize', onResize)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="code-rain" aria-hidden="true" />
      <canvas ref={dotsRef} className="code-rain code-dots" aria-hidden="true" />
    </>
  )
}
