<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { christmasEnabled } from '../christmas.js'

const canvasRef = ref(null)

let rafId = 0
let flakes = []
let width = 0
let height = 0
let isLight = false
let reducedMotion = false
let gustPhase = 0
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
      f.x += f.vx + globalWind * windFactor + Math.sin(f.phase) * f.sway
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
    drawFrame(false)
  } else if (!document.hidden && !rafId) {
    tick()
  }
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

  if (christmasEnabled.value) startSnow()
})

watch(christmasEnabled, (enabled) => {
  if (enabled) {
    flakes = []
    startSnow()
  } else {
    stopLoop()
    flakes = []
  }
})

onBeforeUnmount(() => {
  stopLoop()
  observer?.disconnect()
  motionQuery?.removeEventListener?.('change', onMotionChange)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('visibilitychange', onVisibilityChange)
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
