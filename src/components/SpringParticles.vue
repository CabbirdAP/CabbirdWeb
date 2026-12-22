<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { isBlankPointerDown, springEnabled } from '../season.js'

const canvasRef = ref(null)

let rafId = 0
let particles = []
let bursts = []
let clickItems = []
let clickRings = []
let width = 0
let height = 0
let isLight = false
let reducedMotion = false
let breezePhase = 0
let nextBurstFrames = 110
let mouseX = -999
let mouseY = -999
let mouseVx = 0
let lastMouseX = 0
let observer = null
let motionQuery = null

function syncTheme() {
  if (typeof document === 'undefined') return
  isLight = document.documentElement.getAttribute('data-theme') === 'light'
}

/**
 * 春节飘落粒子：
 *   - envelope (74%): 远 / 中 / 近三层立体飘落红包，带金边、弧形封盖与金色圆扣，随风轻摆翻转
 *   - sparkle  (26%): 细碎鎏金星点，烘托红包飘落时的暖金光泽
 */
function createParticle(randomY = false) {
  const isEnvelope = Math.random() < 0.74
  if (!isEnvelope) {
    const size = 2.0 + Math.random() * 2.8
    return {
      kind: 'sparkle',
      layer: 0,
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 50,
      size,
      vy: 0.48 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.32,
      phase: Math.random() * Math.PI * 2,
      sway: 0.25 + Math.random() * 0.42,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.028,
      flip: Math.random() * Math.PI * 2,
      vflip: 0.035 + Math.random() * 0.045,
      alpha: 0.36 + Math.random() * 0.45
    }
  }

  const roll = Math.random()
  let layer = 0
  if (roll > 0.82) layer = 2
  else if (roll > 0.42) layer = 1

  const size =
    layer === 0
      ? 10 + Math.random() * 4.5
      : layer === 1
        ? 15 + Math.random() * 5.5
        : 21 + Math.random() * 6.5

  const vy =
    layer === 0
      ? 0.48 + Math.random() * 0.42
      : layer === 1
        ? 0.78 + Math.random() * 0.58
        : 1.15 + Math.random() * 0.72

  const alpha =
    layer === 0
      ? 0.42 + Math.random() * 0.24
      : layer === 1
        ? 0.66 + Math.random() * 0.24
        : 0.82 + Math.random() * 0.16

  return {
    kind: 'envelope',
    layer,
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -size * 2 - Math.random() * 70,
    size,
    vy,
    vx: (Math.random() - 0.5) * (layer === 2 ? 0.48 : 0.32),
    phase: Math.random() * Math.PI * 2,
    sway: (0.34 + Math.random() * 0.52) * (layer === 2 ? 1.25 : 1),
    rot: (Math.random() - 0.5) * 0.6,
    rotPhase: Math.random() * Math.PI * 2,
    vrot: 0.014 + Math.random() * 0.018,
    flip: Math.random() * Math.PI * 2,
    vflip: 0.016 + Math.random() * 0.022,
    alpha
  }
}

function targetCount() {
  const area = width * height
  const base = Math.round(area / 12500)
  return Math.max(46, Math.min(105, base))
}

function spawnFirework() {
  const palette = [
    ['#ffd966', '#ff8e53'],
    ['#ff5c6c', '#ffd166'],
    ['#ffbe4f', '#ff6b81']
  ]
  const [c1, c2] = palette[Math.floor(Math.random() * palette.length)]
  const cx = width * (0.12 + Math.random() * 0.76)
  const cy = height * (0.12 + Math.random() * 0.32)
  const spokes = 16 + Math.floor(Math.random() * 6)
  const sparks = Array.from({ length: spokes }, (_, i) => {
    const angle = (i / spokes) * Math.PI * 2 + (Math.random() - 0.5) * 0.14
    const speed = 1.15 + Math.random() * 1.35
    return {
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      x: cx,
      y: cy,
      color: i % 2 === 0 ? c1 : c2,
      r: 1.25 + Math.random() * 1.05
    }
  })
  bursts.push({ life: 0, maxLife: 66 + Math.floor(Math.random() * 22), sparks })
}

function resizeCanvas() {
  const canvas = canvasRef.value
  if (!canvas || typeof window === 'undefined') return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  const ctx = canvas.getContext('2d')
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  const desired = targetCount()
  if (particles.length === 0) {
    particles = Array.from({ length: desired }, () => createParticle(true))
  } else if (particles.length < desired) {
    while (particles.length < desired) particles.push(createParticle(true))
  } else if (particles.length > desired) {
    particles.length = desired
  }
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rad, y)
  ctx.lineTo(x + w - rad, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad)
  ctx.lineTo(x + w, y + h - rad)
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h)
  ctx.lineTo(x + rad, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad)
  ctx.lineTo(x, y + rad)
  ctx.quadraticCurveTo(x, y, x + rad, y)
  ctx.closePath()
}

/** 绘制精致红金小红包 */
function drawRedEnvelope(ctx, p) {
  const w = p.size * 0.76
  const h = p.size * 1.06
  const hw = w / 2
  const hh = h / 2
  const radius = Math.max(1.8, p.size * 0.12)
  const alpha = isLight ? Math.min(0.92, p.alpha * 0.88) : p.alpha
  const flutterX = 0.72 + 0.28 * Math.abs(Math.cos(p.flip))
  const tilt = p.rot + Math.sin(p.rotPhase) * 0.34

  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(tilt)
  ctx.scale(flutterX, 1)
  ctx.globalAlpha = alpha

  // 红包主体（朱红渐变）
  const bodyGrad = ctx.createLinearGradient(-hw, -hh, hw, hh)
  bodyGrad.addColorStop(0, '#f24754')
  bodyGrad.addColorStop(0.6, '#d92332')
  bodyGrad.addColorStop(1, '#a81422')
  roundRectPath(ctx, -hw, -hh, w, h, radius)
  ctx.fillStyle = bodyGrad
  ctx.fill()

  // 细金边
  ctx.strokeStyle = 'rgba(255, 218, 122, 0.78)'
  ctx.lineWidth = Math.max(0.75, p.size * 0.045)
  ctx.stroke()

  // 顶部弧形封盖
  const flapY = -hh + h * 0.3
  const flapDip = -hh + h * 0.48
  ctx.beginPath()
  ctx.moveTo(-hw + 0.6, -hh + radius)
  ctx.quadraticCurveTo(-hw + 0.6, -hh + 0.6, -hw + radius, -hh + 0.6)
  ctx.lineTo(hw - radius, -hh + 0.6)
  ctx.quadraticCurveTo(hw - 0.6, -hh + 0.6, hw - 0.6, -hh + radius)
  ctx.lineTo(hw - 0.6, flapY)
  ctx.quadraticCurveTo(0, flapDip, -hw + 0.6, flapY)
  ctx.closePath()
  ctx.fillStyle = '#e83442'
  ctx.fill()

  // 封盖金色描线
  ctx.beginPath()
  ctx.moveTo(-hw + 0.8, flapY)
  ctx.quadraticCurveTo(0, flapDip, hw - 0.8, flapY)
  ctx.strokeStyle = '#ffd56b'
  ctx.lineWidth = Math.max(0.8, p.size * 0.05)
  ctx.stroke()

  // 中央金色圆形封扣
  const sealY = -hh + h * 0.39
  const sealR = Math.max(1.7, p.size * 0.145)
  ctx.beginPath()
  ctx.arc(0, sealY, sealR, 0, Math.PI * 2)
  ctx.fillStyle = '#ffd666'
  ctx.fill()

  // 近景大红包补一颗小方孔铜钱纹
  if (p.layer === 2) {
    const hole = sealR * 0.56
    ctx.fillStyle = '#c41d2b'
    ctx.fillRect(-hole / 2, sealY - hole / 2, hole, hole)
  }

  ctx.restore()
}

function drawSparkle(ctx, p) {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  const gleam = Math.abs(Math.cos(p.flip))
  const alpha = p.alpha * (0.35 + 0.65 * gleam) * (isLight ? 0.78 : 1)
  ctx.scale(Math.max(0.24, gleam), 1)
  ctx.fillStyle = isLight
    ? `rgba(214, 145, 18, ${alpha.toFixed(3)})`
    : `rgba(255, 218, 112, ${alpha.toFixed(3)})`
  const s = p.size
  ctx.beginPath()
  ctx.moveTo(0, -s)
  ctx.lineTo(s * 0.72, 0)
  ctx.lineTo(0, s)
  ctx.lineTo(-s * 0.72, 0)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/** 在点击空白处向上扇形高抛一把小红包与金铜钱，翻滚飘落 */
function spawnClickBurst(x, y) {
  const count = 16
  const maxItems = 360
  if (clickItems.length > maxItems - count) {
    clickItems.splice(0, clickItems.length - (maxItems - count))
  }
  if (clickRings.length >= 16) clickRings.shift()

  clickRings.push({ x, y, life: 0, maxLife: 26, maxR: 38 })

  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.35
    const speed = 2.2 + Math.random() * 5.0
    const roll = Math.random()
    const kind = roll < 0.58 ? 'envelope' : roll < 0.86 ? 'coin' : 'spark'
    clickItems.push({
      kind,
      layer: 2,
      x: x + (Math.random() - 0.5) * 32,
      y: y + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.45,
      size:
        kind === 'envelope'
          ? 16 + Math.random() * 8
          : kind === 'coin'
            ? 5.8 + Math.random() * 3.2
            : 2.8 + Math.random() * 2.4,
      rot: (Math.random() - 0.5) * 1.1,
      rotPhase: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.11,
      flip: Math.random() * Math.PI * 2,
      vflip: 0.055 + Math.random() * 0.095,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.026,
      life: 1,
      decay: 0.0062 + Math.random() * 0.0025,
      baseAlpha: 0.84 + Math.random() * 0.16,
      alpha: 1,
      hue: Math.random() < 0.65 ? 'gold' : 'red'
    })
  }
}

function drawGoldCoin(ctx, p, alpha) {
  const r = p.size
  const scaleX = Math.max(0.28, Math.abs(Math.cos(p.flip)))
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  ctx.scale(scaleX, 1)
  ctx.globalAlpha = alpha

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r)
  grad.addColorStop(0, '#fff2a8')
  grad.addColorStop(0.6, '#f4be37')
  grad.addColorStop(1, '#b8760c')

  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fillStyle = grad
  ctx.fill()
  ctx.strokeStyle = '#8c5406'
  ctx.lineWidth = 1
  ctx.stroke()

  const hole = r * 0.58
  ctx.fillStyle = isLight ? '#fff6e8' : '#1a1216'
  ctx.fillRect(-hole / 2, -hole / 2, hole, hole)
  ctx.strokeStyle = '#9e6208'
  ctx.lineWidth = 0.8
  ctx.strokeRect(-hole / 2, -hole / 2, hole, hole)
  ctx.restore()
}

function drawFrame(step = true) {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, width, height)

  if (step) {
    breezePhase += 0.0048
    nextBurstFrames -= 1
    if (nextBurstFrames <= 0 && bursts.length < 2) {
      spawnFirework()
      nextBurstFrames = 140 + Math.floor(Math.random() * 140)
    }
  }

  // 柔和远处礼花烟花
  for (let i = bursts.length - 1; i >= 0; i -= 1) {
    const b = bursts[i]
    if (step) b.life += 1
    const progress = b.life / b.maxLife
    if (progress >= 1) {
      bursts.splice(i, 1)
      continue
    }
    const fade = (1 - progress) * (isLight ? 0.34 : 0.56)
    for (const s of b.sparks) {
      const prevX = s.x
      const prevY = s.y
      if (step) {
        s.x += s.vx
        s.y += s.vy
        s.vx *= 0.975
        s.vy = s.vy * 0.975 + 0.018
      }
      ctx.save()
      ctx.globalAlpha = fade
      ctx.strokeStyle = s.color
      ctx.lineWidth = s.r * 0.85
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(prevX, prevY)
      ctx.lineTo(s.x, s.y)
      ctx.stroke()
      ctx.fillStyle = s.color
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
  }

  const wind = Math.sin(breezePhase) * 0.38 + Math.sin(breezePhase * 2.1) * 0.14

  for (let i = 0; i < particles.length; i += 1) {
    const p = particles[i]
    if (step) {
      p.phase += 0.015
      const windFactor = p.layer === 0 ? 0.6 : p.layer === 1 ? 0.95 : 1.3
      let pushX = 0
      const dx = p.x - mouseX
      const dy = p.y - mouseY
      if (dx * dx + dy * dy < 13000) {
        pushX = mouseVx * 0.18 + (dx > 0 ? 0.2 : -0.2)
      }
      p.x += p.vx + wind * windFactor + Math.sin(p.phase) * p.sway + pushX
      p.y += p.vy
      p.flip += p.vflip
      if (p.kind === 'envelope') p.rotPhase += p.vrot
      else p.rot += p.vrot

      if (p.y > height + p.size * 2) {
        particles[i] = createParticle(false)
        continue
      }
      if (p.x < -36) p.x = width + 36
      else if (p.x > width + 36) p.x = -36
    }

    if (p.kind === 'envelope') drawRedEnvelope(ctx, p)
    else drawSparkle(ctx, p)
  }

  // 点击空白处暖金红扩散光环
  for (let i = clickRings.length - 1; i >= 0; i -= 1) {
    const ring = clickRings[i]
    if (step) ring.life += 1
    const p = ring.life / ring.maxLife
    if (p >= 1) {
      clickRings.splice(i, 1)
      continue
    }
    const ease = 1 - (1 - p) * (1 - p)
    const alpha = (1 - p) * (isLight ? 0.38 : 0.5)
    ctx.save()
    ctx.strokeStyle = `rgba(245, 194, 76, ${alpha.toFixed(3)})`
    ctx.lineWidth = 1.8 * (1 - p * 0.5)
    ctx.beginPath()
    ctx.arc(ring.x, ring.y, 4 + ease * ring.maxR, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
  }

  // 点击空白处高抛撒出的红包、金铜钱与星芒（长滞空 + 轻重力 + 3D 翻滚飘落）
  for (let i = clickItems.length - 1; i >= 0; i -= 1) {
    const item = clickItems[i]
    if (step) {
      item.swayPhase += item.swaySpeed
      item.vx *= 0.985
      item.vy = Math.min(item.vy + 0.072, 3.1)
      item.x += item.vx + Math.sin(item.swayPhase) * 0.72 + wind * 0.45
      item.y += item.vy
      item.rot += item.vrot
      item.rotPhase += 0.055
      item.flip += item.vflip
      item.life -= item.decay
    }
    if (item.life <= 0 || item.y > height + 40) {
      clickItems.splice(i, 1)
      continue
    }
    const fade = item.baseAlpha * Math.min(1, item.life * 1.4)
    if (item.kind === 'envelope') {
      item.alpha = fade
      drawRedEnvelope(ctx, item)
    } else if (item.kind === 'coin') {
      drawGoldCoin(ctx, item, fade)
    } else {
      ctx.save()
      ctx.translate(item.x, item.y)
      ctx.rotate(item.rot)
      ctx.fillStyle =
        item.hue === 'red'
          ? `rgba(242, 68, 82, ${fade.toFixed(3)})`
          : `rgba(255, 214, 102, ${fade.toFixed(3)})`
      const s = item.size
      ctx.beginPath()
      ctx.moveTo(0, -s)
      ctx.lineTo(s * 0.72, 0)
      ctx.lineTo(0, s)
      ctx.lineTo(-s * 0.72, 0)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }
  }
  mouseVx *= 0.9
}

function tick() {
  if (!springEnabled.value || document.hidden || reducedMotion) {
    rafId = 0
    return
  }
  drawFrame(true)
  rafId = window.requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
    rafId = 0
  }
}

async function startParticles() {
  stopLoop()
  await nextTick()
  if (!springEnabled.value || !canvasRef.value) return
  syncTheme()
  resizeCanvas()
  if (reducedMotion) {
    drawFrame(false)
  } else if (!document.hidden) {
    tick()
  }
}

function onVisibilityChange() {
  if (!springEnabled.value) return
  if (document.hidden) {
    stopLoop()
  } else if (!reducedMotion && !rafId) {
    tick()
  }
}

function onResize() {
  if (!springEnabled.value) return
  resizeCanvas()
  if (reducedMotion) drawFrame(false)
}

function onMotionChange(event) {
  reducedMotion = event.matches
  if (!springEnabled.value) return
  if (reducedMotion) {
    stopLoop()
    bursts = []
    clickItems = []
    clickRings = []
    drawFrame(false)
  } else if (!document.hidden && !rafId) {
    tick()
  }
}

function onDocumentPointerDown(event) {
  if (!springEnabled.value || reducedMotion || document.hidden) return
  if (!isBlankPointerDown(event)) return
  spawnClickBurst(event.clientX, event.clientY)
}

function onPointerMove(event) {
  mouseVx = Math.max(-14, Math.min(14, (event.clientX - lastMouseX) * 0.22))
  lastMouseX = event.clientX
  mouseX = event.clientX
  mouseY = event.clientY
}

onMounted(() => {
  motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') || null
  reducedMotion = Boolean(motionQuery?.matches)
  motionQuery?.addEventListener?.('change', onMotionChange)

  observer = new MutationObserver(() => {
    syncTheme()
    if (springEnabled.value && reducedMotion) drawFrame(false)
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })

  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)
  document.addEventListener('pointerdown', onDocumentPointerDown, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  if (springEnabled.value) startParticles()
})

watch(springEnabled, (enabled) => {
  if (enabled) {
    particles = []
    bursts = []
    clickItems = []
    clickRings = []
    startParticles()
  } else {
    stopLoop()
    particles = []
    bursts = []
    clickItems = []
    clickRings = []
  }
})

onBeforeUnmount(() => {
  stopLoop()
  observer?.disconnect()
  motionQuery?.removeEventListener?.('change', onMotionChange)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('visibilitychange', onVisibilityChange)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
  window.removeEventListener('pointermove', onPointerMove)
})
</script>

<template>
  <template v-if="springEnabled">
    <canvas ref="canvasRef" class="cny-particles" aria-hidden="true"></canvas>
    <!-- 视口底部祥云鎏金云海边沿 -->
    <div class="cny-ground-clouds" aria-hidden="true">
      <svg viewBox="0 0 1440 34" preserveAspectRatio="none" focusable="false">
        <path
          class="cny-cloud-back"
          d="M0,34 L0,21 C70,9 145,10 198,21 C255,10 340,8 410,20 C485,8 575,10 640,21 C710,9 805,8 875,20 C950,9 1040,10 1110,21 C1185,9 1275,9 1345,20 C1385,13 1418,14 1440,18 L1440,34 Z"
        />
        <path
          class="cny-cloud-front"
          d="M0,34 L0,26 C95,15 190,17 265,26 C345,16 440,17 520,26 C610,16 710,16 795,26 C885,15 985,17 1070,26 C1155,16 1255,16 1340,26 C1385,20 1418,21 1440,24 L1440,34 Z"
        />
      </svg>
    </div>
  </template>
</template>
