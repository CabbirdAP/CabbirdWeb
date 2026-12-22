<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { christmasEnabled, isBlankPointerDown } from '../season.js'

const canvasRef = ref(null)

let rafId = 0
let flakes = []
let clickBursts = []
let clickRings = []
let width = 0
let height = 0
let isLight = false
let reducedMotion = false
let gustPhase = 0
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
 * 三层立体雪花：
 *   layer 0 (远景 46%): 细密轻盈的小雪粒，营造漫天飞雪氛围
 *   layer 1 (中景 38%): 清晰雪粒 + 六角分枝雪晶
 *   layer 2 (近景 16%): 柔光大雪团 + 精致六角雪花，下落略快、景深感更强
 */
function createFlake(randomY = false) {
  const roll = Math.random()
  let layer = 0
  if (roll > 0.84) layer = 2
  else if (roll > 0.46) layer = 1

  const crystal = layer === 2 ? Math.random() < 0.48 : layer === 1 ? Math.random() < 0.34 : false
  const r =
    layer === 0
      ? 1.1 + Math.random() * 1.5
      : layer === 1
        ? crystal
          ? 3.8 + Math.random() * 2.6
          : 2.0 + Math.random() * 2.1
        : crystal
          ? 6.2 + Math.random() * 3.4
          : 4.0 + Math.random() * 3.2

  const vy =
    layer === 0
      ? 0.45 + Math.random() * 0.55
      : layer === 1
        ? 0.85 + Math.random() * 0.85
        : 1.35 + Math.random() * 1.1

  const alpha =
    layer === 0
      ? 0.28 + Math.random() * 0.32
      : layer === 1
        ? 0.52 + Math.random() * 0.36
        : 0.62 + Math.random() * 0.32

  return {
    layer,
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -r * 3 - Math.random() * 60,
    r,
    crystal,
    vy,
    vx: (Math.random() - 0.5) * (layer === 2 ? 0.55 : 0.35),
    phase: Math.random() * Math.PI * 2,
    sway: (0.28 + Math.random() * 0.52) * (layer === 2 ? 1.35 : 1),
    rot: Math.random() * Math.PI,
    vrot: (Math.random() - 0.5) * (layer === 2 ? 0.022 : 0.014),
    alpha
  }
}

function targetCount() {
  const area = width * height
  const base = Math.round(area / 6200)
  return Math.max(88, Math.min(230, base))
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
  if (flakes.length === 0) {
    flakes = Array.from({ length: desired }, () => createFlake(true))
  } else if (flakes.length < desired) {
    while (flakes.length < desired) flakes.push(createFlake(true))
  } else if (flakes.length > desired) {
    flakes.length = desired
  }
}

/** 六角分枝雪晶 */
function drawCrystal(ctx, x, y, r, rot, detailed) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.lineWidth = Math.max(0.9, r * 0.16)
  ctx.lineCap = 'round'
  ctx.beginPath()
  for (let i = 0; i < 6; i += 1) {
    const angle = (i * Math.PI) / 3
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    ctx.moveTo(0, 0)
    ctx.lineTo(cos * r, sin * r)
    if (detailed) {
      const branchStart = r * 0.58
      const branchLen = r * 0.34
      const bx = cos * branchStart
      const by = sin * branchStart
      const a1 = angle + 0.62
      const a2 = angle - 0.62
      ctx.moveTo(bx, by)
      ctx.lineTo(bx + Math.cos(a1) * branchLen, by + Math.sin(a1) * branchLen)
      ctx.moveTo(bx, by)
      ctx.lineTo(bx + Math.cos(a2) * branchLen, by + Math.sin(a2) * branchLen)
    }
  }
  ctx.stroke()
  ctx.restore()
}

/** 近景柔光雪团（径向渐变模拟景深散景） */
function drawBokehFlake(ctx, x, y, r, alpha) {
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
  if (isLight) {
    grad.addColorStop(0, `rgba(255, 255, 255, ${(alpha * 0.95).toFixed(3)})`)
    grad.addColorStop(0.55, `rgba(182, 206, 236, ${(alpha * 0.72).toFixed(3)})`)
    grad.addColorStop(1, 'rgba(155, 185, 224, 0)')
  } else {
    grad.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(3)})`)
    grad.addColorStop(0.5, `rgba(222, 238, 255, ${(alpha * 0.55).toFixed(3)})`)
    grad.addColorStop(1, 'rgba(200, 226, 255, 0)')
  }
  ctx.fillStyle = grad
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
}

/** 在点击空白处向上扇形高抛一捧雪晶与冰霜星芒，随风翻滚飘落 */
function spawnClickBurst(x, y) {
  const count = 18
  const maxParticles = 380
  if (clickBursts.length > maxParticles - count) {
    clickBursts.splice(0, clickBursts.length - (maxParticles - count))
  }
  if (clickRings.length >= 16) clickRings.shift()

  clickRings.push({ x, y, life: 0, maxLife: 26, maxR: 36 })

  for (let i = 0; i < count; i += 1) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.35
    const speed = 2.2 + Math.random() * 5.0
    const roll = Math.random()
    const kind = roll < 0.52 ? 'crystal' : roll < 0.78 ? 'puff' : 'star'
    clickBursts.push({
      kind,
      x: x + (Math.random() - 0.5) * 28,
      y: y + (Math.random() - 0.5) * 18,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.35,
      r:
        kind === 'crystal'
          ? 5.2 + Math.random() * 4.8
          : kind === 'puff'
            ? 3.2 + Math.random() * 3.4
            : 2.6 + Math.random() * 2.4,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.11,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.02 + Math.random() * 0.028,
      life: 1,
      decay: 0.0062 + Math.random() * 0.0026,
      alpha: 0.78 + Math.random() * 0.2,
      tint: Math.random() < 0.28 ? 'ice' : Math.random() < 0.14 ? 'gold' : 'white'
    })
  }
}

function drawFourStar(ctx, x, y, r, rot) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rot)
  ctx.beginPath()
  for (let i = 0; i < 8; i += 1) {
    const radius = i % 2 === 0 ? r : r * 0.34
    const a = (i * Math.PI) / 4
    const px = Math.cos(a) * radius
    const py = Math.sin(a) * radius
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

function drawFrame(step = true) {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.clearRect(0, 0, width, height)

  if (step) gustPhase += 0.0045
  const globalWind = Math.sin(gustPhase) * 0.42 + Math.sin(gustPhase * 2.3) * 0.16

  for (let i = 0; i < flakes.length; i += 1) {
    const f = flakes[i]
    if (step) {
      f.phase += 0.015
      const windFactor = f.layer === 0 ? 0.55 : f.layer === 1 ? 0.9 : 1.35
      let pushX = 0
      const dx = f.x - mouseX
      const dy = f.y - mouseY
      if (dx * dx + dy * dy < 12000) {
        pushX = mouseVx * 0.16 + (dx > 0 ? 0.18 : -0.18)
      }
      f.x += f.vx + globalWind * windFactor + Math.sin(f.phase) * f.sway + pushX
      f.y += f.vy
      f.rot += f.vrot

      if (f.y > height + f.r * 3) {
        flakes[i] = createFlake(false)
        continue
      }
      if (f.x < -24) f.x = width + 24
      else if (f.x > width + 24) f.x = -24
    }

    const alpha = isLight ? Math.min(0.95, f.alpha * 0.92) : f.alpha
    if (f.crystal) {
      ctx.strokeStyle = isLight
        ? `rgba(104, 146, 202, ${alpha.toFixed(3)})`
        : `rgba(235, 245, 255, ${alpha.toFixed(3)})`
      drawCrystal(ctx, f.x, f.y, f.r, f.rot, f.layer === 2)
    } else if (f.layer === 2) {
      drawBokehFlake(ctx, f.x, f.y, f.r, alpha)
    } else {
      ctx.fillStyle = isLight
        ? `rgba(128, 166, 214, ${(alpha * 0.78).toFixed(3)})`
        : `rgba(244, 249, 255, ${alpha.toFixed(3)})`
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  // 点击空白处扩散冰霜光环
  for (let i = clickRings.length - 1; i >= 0; i -= 1) {
    const ring = clickRings[i]
    if (step) ring.life += 1
    const p = ring.life / ring.maxLife
    if (p >= 1) {
      clickRings.splice(i, 1)
      continue
    }
    const ease = 1 - (1 - p) * (1 - p)
    const alpha = (1 - p) * (isLight ? 0.34 : 0.45)
    ctx.save()
    ctx.strokeStyle = isLight
      ? `rgba(98, 148, 212, ${alpha.toFixed(3)})`
      : `rgba(216, 238, 255, ${alpha.toFixed(3)})`
    ctx.lineWidth = 1.6 * (1 - p * 0.5)
    ctx.beginPath()
    ctx.arc(ring.x, ring.y, 4 + ease * ring.maxR, 0, Math.PI * 2)
    ctx.stroke()
    ctx.restore()
  }

  // 点击空白处高抛撒出的雪晶与星芒（长滞空 + 轻重力 + 摆动飘落）
  for (let i = clickBursts.length - 1; i >= 0; i -= 1) {
    const b = clickBursts[i]
    if (step) {
      b.swayPhase += b.swaySpeed
      b.vx *= 0.984
      b.vy = Math.min(b.vy + 0.068, 2.8)
      b.x += b.vx + Math.sin(b.swayPhase) * 0.65 + globalWind * 0.5
      b.y += b.vy
      b.rot += b.vrot
      b.life -= b.decay
    }
    if (b.life <= 0 || b.y > height + 36) {
      clickBursts.splice(i, 1)
      continue
    }
    const alpha = b.alpha * Math.min(1, b.life * 1.4) * (isLight ? 0.92 : 0.98)
    const color =
      b.tint === 'gold'
        ? isLight
          ? `rgba(210, 146, 22, ${alpha.toFixed(3)})`
          : `rgba(255, 224, 126, ${alpha.toFixed(3)})`
        : b.tint === 'ice'
          ? isLight
            ? `rgba(74, 134, 204, ${alpha.toFixed(3)})`
            : `rgba(148, 216, 255, ${alpha.toFixed(3)})`
          : isLight
            ? `rgba(104, 150, 208, ${alpha.toFixed(3)})`
            : `rgba(245, 251, 255, ${alpha.toFixed(3)})`

    if (b.kind === 'crystal') {
      ctx.strokeStyle = color
      drawCrystal(ctx, b.x, b.y, b.r, b.rot, true)
    } else if (b.kind === 'star') {
      ctx.fillStyle = color
      drawFourStar(ctx, b.x, b.y, b.r, b.rot)
    } else {
      drawBokehFlake(ctx, b.x, b.y, b.r, alpha)
    }
  }
  mouseVx *= 0.9
}

function tick() {
  if (!christmasEnabled.value || document.hidden || reducedMotion) {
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

async function startSnow() {
  stopLoop()
  await nextTick()
  if (!christmasEnabled.value || !canvasRef.value) return
  syncTheme()
  resizeCanvas()
  if (reducedMotion) {
    drawFrame(false)
  } else if (!document.hidden) {
    tick()
  }
}

function onVisibilityChange() {
  if (!christmasEnabled.value) return
  if (document.hidden) {
    stopLoop()
  } else if (!reducedMotion && !rafId) {
    tick()
  }
}

function onResize() {
  if (!christmasEnabled.value) return
  resizeCanvas()
  if (reducedMotion) drawFrame(false)
}

function onMotionChange(event) {
  reducedMotion = event.matches
  if (!christmasEnabled.value) return
  if (reducedMotion) {
    stopLoop()
    clickBursts = []
    clickRings = []
    drawFrame(false)
  } else if (!document.hidden && !rafId) {
    tick()
  }
}

function onDocumentPointerDown(event) {
  if (!christmasEnabled.value || reducedMotion || document.hidden) return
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
    if (christmasEnabled.value && reducedMotion) drawFrame(false)
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  })

  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange)
  document.addEventListener('pointerdown', onDocumentPointerDown, { passive: true })
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  if (christmasEnabled.value) startSnow()
})

watch(christmasEnabled, (enabled) => {
  if (enabled) {
    flakes = []
    clickBursts = []
    clickRings = []
    startSnow()
  } else {
    stopLoop()
    flakes = []
    clickBursts = []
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
  <template v-if="christmasEnabled">
    <canvas ref="canvasRef" class="xmas-snow" aria-hidden="true"></canvas>
    <!-- 视口底部柔和积雪边沿，常驻但不遮挡正文交互 -->
    <div class="xmas-ground-snow" aria-hidden="true">
      <svg viewBox="0 0 1440 34" preserveAspectRatio="none" focusable="false">
        <path
          class="xmas-ground-back"
          d="M0,34 L0,20 C110,9 210,23 340,15 C470,7 600,24 760,16 C920,8 1060,22 1210,14 C1320,8 1390,17 1440,13 L1440,34 Z"
        />
        <path
          class="xmas-ground-front"
          d="M0,34 L0,25 C150,15 290,29 450,21 C610,13 760,28 940,20 C1120,12 1290,26 1440,19 L1440,34 Z"
        />
      </svg>
    </div>
  </template>
</template>
