<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const canvasRef = ref(null)

/** 游荡磷火 */
const wisps = [
  { left: '10%', bottom: '14%', delay: '0s', duration: '10s', size: 8 },
  { left: '26%', bottom: '8%', delay: '-3s', duration: '13s', size: 6 },
  { left: '46%', bottom: '5%', delay: '-8s', duration: '12s', size: 7 },
  { left: '66%', bottom: '11%', delay: '-5s', duration: '11s', size: 8 },
  { left: '84%', bottom: '15%', delay: '-2s', duration: '14s', size: 9 },
  { left: '92%', bottom: '7%', delay: '-6s', duration: '10s', size: 6 }
]

/** 点击处淡淡浮现的朱砂古印 */
const seals = ref([])
let sealSeq = 0
const SEAL_GLYPHS = ['奠', '囍', '封', '阴', '煞']

/* ---------------- 自动播放阴间氛围音（无任何按钮，首次交互即无缝启音） ---------------- */
let audioCtx = null
let masterGain = null
let chimeTimer = null
let clapperTimer = null
let suonaTimer = null
let activeNodes = []
let audioStarted = false

function buildAmbience() {
  if (audioStarted) return
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return

  audioCtx = new Ctx()
  audioStarted = true

  masterGain = audioCtx.createGain()
  masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime)
  masterGain.gain.exponentialRampToValueAtTime(0.22, audioCtx.currentTime + 2.4)
  masterGain.connect(audioCtx.destination)

  // 1. 幽冥低频共鸣（D2 + 减五度 Ab2 微弱拍频）
  ;[65.41, 66.15, 92.5].forEach((freq, idx) => {
    const osc = audioCtx.createOscillator()
    const g = audioCtx.createGain()
    osc.type = idx === 2 ? 'triangle' : 'sine'
    osc.frequency.value = freq
    g.gain.value = idx === 2 ? 0.045 : 0.14
    osc.connect(g)
    g.connect(masterGain)
    osc.start()
    activeNodes.push(osc)
  })

  // 2. 荒村夜风（滤波布朗噪点 + 缓慢扫频）
  const bufferSize = audioCtx.sampleRate * 3
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate)
  const data = noiseBuffer.getChannelData(0)
  let last = 0
  for (let i = 0; i < bufferSize; i += 1) {
    const white = Math.random() * 2 - 1
    data[i] = (last + 0.02 * white) / 1.02
    last = data[i]
    data[i] *= 3.1
  }
  const wind = audioCtx.createBufferSource()
  wind.buffer = noiseBuffer
  wind.loop = true

  const windFilter = audioCtx.createBiquadFilter()
  windFilter.type = 'bandpass'
  windFilter.frequency.value = 300
  windFilter.Q.value = 3.8

  const lfo = audioCtx.createOscillator()
  const lfoGain = audioCtx.createGain()
  lfo.frequency.value = 0.11
  lfoGain.gain.value = 180
  lfo.connect(lfoGain)
  lfoGain.connect(windFilter.frequency)
  lfo.start()

  const windGain = audioCtx.createGain()
  windGain.gain.value = 0.28
  wind.connect(windFilter)
  windFilter.connect(windGain)
  windGain.connect(masterGain)
  wind.start()
  activeNodes.push(wind, lfo)

  // 3. 残弦古筝 + 引魂铜铃泛音
  const eerieNotes = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33, 622.25]
  const playPluck = () => {
    if (!audioCtx || audioCtx.state !== 'running' || !masterGain) return
    const now = audioCtx.currentTime
    const freq = eerieNotes[Math.floor(Math.random() * eerieNotes.length)]
    const osc = audioCtx.createOscillator()
    const overtone = audioCtx.createOscillator()
    const env = audioCtx.createGain()
    osc.type = 'triangle'
    overtone.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.982, now + 2.9)
    overtone.frequency.setValueAtTime(freq * 2.756, now)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.linearRampToValueAtTime(0.11, now + 0.025)
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.6)

    osc.connect(env)
    overtone.connect(env)
    env.connect(masterGain)
    osc.start(now)
    overtone.start(now)
    osc.stop(now + 3.7)
    overtone.stop(now + 3.7)
  }

  // 4. 远方打更梆子 / 木鱼（空心木双响）
  const playClapper = () => {
    if (!audioCtx || audioCtx.state !== 'running' || !masterGain) return
    const strike = (offset, pitch) => {
      const now = audioCtx.currentTime + offset
      const osc = audioCtx.createOscillator()
      const env = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(pitch, now)
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.72, now + 0.14)
      env.gain.setValueAtTime(0.0001, now)
      env.gain.linearRampToValueAtTime(0.15, now + 0.006)
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)
      osc.connect(env)
      env.connect(masterGain)
      osc.start(now)
      osc.stop(now + 0.28)
    }
    strike(0, 720)
    strike(0.45, 590)
  }

  // 5. 雾中远处隐约飘来的出殡唢呐悲调 + 低沉丧锣
  const playDistantSuona = () => {
    if (!audioCtx || audioCtx.state !== 'running' || !masterGain) return
    const now = audioCtx.currentTime
    // 远方暗锣
    ;[112, 168, 234, 311].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator()
      const g = audioCtx.createGain()
      osc.type = idx % 2 ? 'triangle' : 'sawtooth'
      osc.frequency.setValueAtTime(freq, now)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.95, now + 3.0)
      g.gain.setValueAtTime(0.0001, now)
      g.gain.linearRampToValueAtTime(0.045 / (idx * 0.5 + 1), now + 0.04)
      g.gain.exponentialRampToValueAtTime(0.0001, now + 3.1)
      osc.connect(g)
      g.connect(masterGain)
      osc.start(now)
      osc.stop(now + 3.2)
    })

    // 幽远鼻音唢呐滑音（柔低通模拟雾中远距离传声）
    const notes = [
      { t: 0.35, f1: 523.25, f2: 587.33, dur: 0.65 },
      { t: 1.05, f1: 587.33, f2: 698.46, dur: 0.75 },
      { t: 1.85, f1: 698.46, f2: 622.25, dur: 0.7 },
      { t: 2.6, f1: 622.25, f2: 523.25, dur: 1.3 }
    ]
    notes.forEach((n) => {
      const osc = audioCtx.createOscillator()
      const vib = audioCtx.createOscillator()
      const vibGain = audioCtx.createGain()
      const bp = audioCtx.createBiquadFilter()
      const lp = audioCtx.createBiquadFilter()
      const env = audioCtx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(n.f1, now + n.t)
      osc.frequency.exponentialRampToValueAtTime(n.f2, now + n.t + n.dur * 0.5)

      vib.frequency.value = 5.6
      vibGain.gain.value = 9
      vib.connect(vibGain)
      vibGain.connect(osc.frequency)

      bp.type = 'bandpass'
      bp.frequency.value = 1320
      bp.Q.value = 3.4
      lp.type = 'lowpass'
      lp.frequency.value = 1600

      env.gain.setValueAtTime(0.0001, now + n.t)
      env.gain.linearRampToValueAtTime(0.085, now + n.t + 0.1)
      env.gain.setValueAtTime(0.072, now + n.t + n.dur * 0.72)
      env.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.dur)

      osc.connect(bp)
      bp.connect(lp)
      lp.connect(env)
      env.connect(masterGain)
      osc.start(now + n.t)
      vib.start(now + n.t)
      osc.stop(now + n.t + n.dur + 0.05)
      vib.stop(now + n.t + n.dur + 0.05)
    })
  }

  chimeTimer = window.setInterval(playPluck, 3900)
  clapperTimer = window.setInterval(playClapper, 8400)
  suonaTimer = window.setInterval(playDistantSuona, 19000)

  // 若浏览器允许直接播放，立刻响起第一声残弦与远方出殡调
  if (audioCtx.state === 'running') {
    playPluck()
    window.setTimeout(playDistantSuona, 2800)
  }
}

function ensureAudioRunning() {
  if (!audioStarted) {
    buildAmbience()
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
}

function stopAmbience() {
  if (chimeTimer) clearInterval(chimeTimer)
  if (clapperTimer) clearInterval(clapperTimer)
  if (suonaTimer) clearInterval(suonaTimer)
  activeNodes.forEach((n) => {
    try {
      n.stop()
    } catch {
      /* ignore */
    }
  })
  activeNodes = []
  if (audioCtx) {
    audioCtx.close().catch(() => {})
    audioCtx = null
    masterGain = null
  }
  audioStarted = false
}

/* ---------------- 漫天纸钱持续飘落 Canvas 引擎 ---------------- */
let canvasRaf = 0
let papers = []
let embers = []
let mouseX = -999
let mouseY = -999
let mouseVx = 0

function createPaper(w, h, burst = null) {
  // 0: 白圆买路钱(带方孔), 1: 黄表方纸钱(带方孔), 2: 泛黄长条冥纸/残符, 3: 烧焦纸灰
  const r = Math.random()
  const kind = r < 0.38 ? 0 : r < 0.74 ? 1 : r < 0.9 ? 2 : 3
  const size = kind === 2 ? 12 + Math.random() * 14 : 11 + Math.random() * 15
  if (burst) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2
    const speed = 2.0 + Math.random() * 4.8
    return {
      kind,
      x: burst.x + (Math.random() - 0.5) * 32,
      y: burst.y + (Math.random() - 0.5) * 20,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
      flip: Math.random() * Math.PI * 2,
      vFlip: 0.05 + Math.random() * 0.1,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.018 + Math.random() * 0.025,
      alpha: 0.72 + Math.random() * 0.2,
      burst: true,
      life: 1
    }
  }
  return {
    kind,
    x: Math.random() * w,
    y: Math.random() * -h,
    vx: (Math.random() - 0.5) * 0.75,
    vy: 0.65 + Math.random() * 1.5,
    size,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.036,
    flip: Math.random() * Math.PI * 2,
    vFlip: 0.025 + Math.random() * 0.055,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.022,
    alpha: 0.34 + Math.random() * 0.44,
    burst: false,
    life: 1
  }
}

function createEmber(w, h) {
  return {
    x: Math.random() * w,
    y: h + Math.random() * 80,
    vx: (Math.random() - 0.5) * 0.6,
    vy: -(0.5 + Math.random() * 1.15),
    r: 1.1 + Math.random() * 2.0,
    alpha: 0.3 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2
  }
}

function drawPaper(ctx, p) {
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  const scaleY = Math.cos(p.flip)
  ctx.scale(1, Math.abs(scaleY) < 0.15 ? 0.15 : scaleY)
  ctx.globalAlpha = p.alpha * p.life

  const s = p.size
  if (p.kind === 0) {
    // 圆形素白买路钱（中空方孔）
    ctx.fillStyle = '#e7dfd0'
    ctx.strokeStyle = 'rgba(130, 118, 102, .65)'
    ctx.lineWidth = 0.8
    ctx.beginPath()
    ctx.arc(0, 0, s * 0.54, 0, Math.PI * 2)
    ctx.rect(-s * 0.17, -s * 0.17, s * 0.34, s * 0.34)
    ctx.fill('evenodd')
    ctx.stroke()
  } else if (p.kind === 1) {
    // 黄表纸方纸钱（中空方孔 + 焦边）
    ctx.fillStyle = '#d49d3b'
    ctx.strokeStyle = '#6e340b'
    ctx.lineWidth = 0.9
    ctx.beginPath()
    ctx.rect(-s * 0.5, -s * 0.5, s, s)
    ctx.rect(-s * 0.16, -s * 0.16, s * 0.32, s * 0.32)
    ctx.fill('evenodd')
    ctx.stroke()
  } else if (p.kind === 2) {
    // 残缺黄纸冥钞
    ctx.fillStyle = '#c88d2a'
    ctx.fillRect(-s * 0.35, -s * 0.7, s * 0.7, s * 1.4)
    ctx.strokeStyle = '#861016'
    ctx.lineWidth = 0.9
    ctx.strokeRect(-s * 0.23, -s * 0.54, s * 0.46, s * 1.08)
  } else {
    // 燃灰黑纸屑
    ctx.fillStyle = '#473632'
    ctx.strokeStyle = 'rgba(217, 30, 40, .42)'
    ctx.lineWidth = 0.7
    ctx.beginPath()
    ctx.rect(-s * 0.44, -s * 0.44, s * 0.88, s * 0.88)
    ctx.fill()
    ctx.stroke()
  }
  ctx.restore()
}

let pointerRaf = 0
let lastPointerX = 0
function onPointerMove(e) {
  mouseVx = (e.clientX - lastPointerX) * 0.08
  lastPointerX = e.clientX
  mouseX = e.clientX
  mouseY = e.clientY
  if (pointerRaf) return
  pointerRaf = window.requestAnimationFrame(() => {
    document.documentElement.style.setProperty('--mx', `${mouseX}px`)
    document.documentElement.style.setProperty('--my', `${mouseY}px`)
    pointerRaf = 0
  })
}

function onClick(e) {
  ensureAudioRunning()
  const id = ++sealSeq
  const glyph = SEAL_GLYPHS[id % SEAL_GLYPHS.length]
  const rotate = ((id * 19) % 33) - 16
  seals.value.push({ id, x: e.clientX, y: e.clientY, glyph, rotate })

  // 轻点自然惊起几片纸钱
  const w = window.innerWidth
  const h = window.innerHeight
  for (let i = 0; i < 10; i += 1) {
    papers.push(createPaper(w, h, { x: e.clientX, y: e.clientY }))
  }
  if (papers.length > 260) papers.splice(0, papers.length - 260)

  window.setTimeout(() => {
    seals.value = seals.value.filter((item) => item.id !== id)
  }, 1150)
}

onMounted(() => {
  const canvas = canvasRef.value
  const ctx = canvas?.getContext('2d')
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  // 尝试立刻自动播放阴乐，并在首次交互时静默解锁浏览器音频限制
  try {
    buildAmbience()
  } catch {
    /* ignore */
  }
  const unlock = () => ensureAudioRunning()
  window.addEventListener('pointerdown', unlock, { passive: true })
  window.addEventListener('keydown', unlock, { passive: true })
  window.addEventListener('touchstart', unlock, { passive: true })

  const resize = () => {
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  window.addEventListener('resize', resize)

  // 持续漫天 118 张纸钱 + 26 颗火盆火星
  const w = window.innerWidth
  const h = window.innerHeight
  const baseCount = reduced ? 32 : 118
  papers = Array.from({ length: baseCount }, () => {
    const p = createPaper(w, h)
    p.y = Math.random() * h
    return p
  })
  embers = Array.from({ length: reduced ? 8 : 26 }, () => {
    const em = createEmber(w, h)
    em.y = Math.random() * h
    return em
  })

  const render = () => {
    if (!ctx) return
    const cw = window.innerWidth
    const ch = window.innerHeight
    ctx.clearRect(0, 0, cw, ch)

    for (let i = 0; i < embers.length; i += 1) {
      const em = embers[i]
      if (!reduced) {
        em.phase += 0.04
        em.x += em.vx + Math.sin(em.phase) * 0.35
        em.y += em.vy
        if (em.y < -10) {
          em.y = ch + 10
          em.x = Math.random() * cw
        }
      }
      ctx.save()
      ctx.globalAlpha = em.alpha * (0.6 + 0.4 * Math.sin(em.phase * 2))
      ctx.fillStyle = '#ff5436'
      ctx.shadowColor = '#ff2a1a'
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.arc(em.x, em.y, em.r, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    for (let i = papers.length - 1; i >= 0; i -= 1) {
      const p = papers[i]
      if (!reduced) {
        p.swayPhase += p.swaySpeed
        if (p.burst) {
          p.vy += 0.07
          p.vx *= 0.985
          p.life -= 0.007
        } else {
          const dx = p.x - mouseX
          const dy = p.y - mouseY
          if (dx * dx + dy * dy < 22000) {
            p.vx += mouseVx * 0.04
          }
          p.vx *= 0.98
        }
        p.x += p.vx + Math.sin(p.swayPhase) * 0.95
        p.y += p.vy
        p.rot += p.vRot
        p.flip += p.vFlip

        if (p.burst && (p.life <= 0 || p.y > ch + 40)) {
          papers.splice(i, 1)
          continue
        }
        if (!p.burst && p.y > ch + 30) {
          p.y = -24
          p.x = Math.random() * cw
          p.vx = (Math.random() - 0.5) * 0.75
        }
        if (p.x < -40) p.x = cw + 30
        if (p.x > cw + 40) p.x = -30
      }
      drawPaper(ctx, p)
    }
    mouseVx *= 0.9

    if (!reduced) canvasRaf = window.requestAnimationFrame(render)
  }
  render()

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('click', onClick, { passive: true })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('keydown', unlock)
    window.removeEventListener('touchstart', unlock)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('click', onClick)
  if (pointerRaf) cancelAnimationFrame(pointerRaf)
  if (canvasRaf) cancelAnimationFrame(canvasRaf)
  stopAmbience()
})
</script>

<template>
  <!-- 全屏自然阴间氛围层（零按钮、零刻意文案，纯视觉与声景渗透） -->
  <div class="horror-stage" aria-hidden="true">
    <!-- 隐约残褪冥印底纹 -->
    <div class="horror-ghost-wall">
      <span class="ghost-char g1">奠</span>
      <span class="ghost-char g2">囍</span>
      <span class="ghost-char g5">奠</span>
    </div>

    <!-- 持续漫天纸钱 Canvas -->
    <canvas ref="canvasRef" class="joss-canvas"></canvas>

    <!-- 提灯幽火照路 -->
    <div class="horror-lantern-beam"></div>

    <!-- 血雾暗角 + 烛火摇曳 + 老式录像噪点 -->
    <div class="horror-vignette"></div>
    <div class="horror-grain"></div>

    <!-- 左右红白撞煞灯笼与随风摇曳的残破垂幡（纯图形，不堆砌刻意段子） -->
    <div class="horror-rail horror-rail-left">
      <div class="lantern-rig lantern-white">
        <div class="lantern-cord"></div>
        <svg class="lantern-svg" viewBox="0 0 84 150" width="72" height="128">
          <rect x="27" y="4" width="30" height="8" rx="2" fill="currentColor" opacity=".88" />
          <ellipse cx="42" cy="56" rx="30" ry="45" class="lantern-body" />
          <path d="M42 11 C22 28 22 84 42 101 M42 11 C62 28 62 84 42 101" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".42" />
          <text x="42" y="67" text-anchor="middle" class="lantern-glyph">奠</text>
          <rect x="28" y="100" width="28" height="8" rx="2" fill="currentColor" opacity=".88" />
          <path d="M35 108 L31 144 M42 108 L42 148 M49 108 L53 144" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75" />
        </svg>
      </div>
      <!-- 素白招魂垂幡 -->
      <svg class="cloth-banner banner-white" viewBox="0 0 36 220" width="32" height="196">
        <path d="M6 0 L30 0 L32 192 L24 214 L18 196 L11 218 L4 190 Z" fill="rgba(224,218,204,.13)" stroke="rgba(226,218,204,.34)" stroke-width="1" />
        <path d="M18 18 C11 32 25 46 14 64 C26 80 10 98 22 116 C12 134 24 152 18 176" fill="none" stroke="rgba(210,40,46,.42)" stroke-width="1.4" stroke-linecap="round" />
      </svg>
    </div>

    <div class="horror-rail horror-rail-right">
      <div class="lantern-rig lantern-red">
        <div class="lantern-cord"></div>
        <svg class="lantern-svg" viewBox="0 0 84 150" width="72" height="128">
          <rect x="27" y="4" width="30" height="8" rx="2" fill="currentColor" opacity=".88" />
          <ellipse cx="42" cy="56" rx="30" ry="45" class="lantern-body" />
          <path d="M42 11 C22 28 22 84 42 101 M42 11 C62 28 62 84 42 101" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".42" />
          <text x="42" y="67" text-anchor="middle" class="lantern-glyph">囍</text>
          <rect x="28" y="100" width="28" height="8" rx="2" fill="currentColor" opacity=".88" />
          <path d="M35 108 L31 144 M42 108 L42 148 M49 108 L53 144" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".75" />
        </svg>
      </div>
      <!-- 血红冥婚长幡 -->
      <svg class="cloth-banner banner-red" viewBox="0 0 36 220" width="32" height="196">
        <path d="M6 0 L30 0 L32 192 L24 214 L18 196 L11 218 L4 190 Z" fill="rgba(164,14,22,.28)" stroke="rgba(223,176,82,.42)" stroke-width="1" />
        <path d="M18 18 C25 32 11 46 22 64 C10 80 26 98 14 116 C24 134 12 152 18 176" fill="none" stroke="rgba(242,202,126,.46)" stroke-width="1.4" stroke-linecap="round" />
      </svg>
    </div>

    <!-- 角落暗影中静静伫立的扎纸人童男童女 -->
    <div class="paper-doll paper-doll-left">
      <svg viewBox="0 0 110 150" width="104" height="142">
        <circle cx="29" cy="30" r="11" fill="#120c0d" stroke="#5c4c47" stroke-width="1.2" />
        <circle cx="81" cy="30" r="11" fill="#120c0d" stroke="#5c4c47" stroke-width="1.2" />
        <path d="M36 22 Q55 8 74 22 L76 40 Q55 32 34 40 Z" fill="#120c0d" />
        <ellipse cx="55" cy="54" rx="26" ry="30" fill="#d9d1c2" stroke="#524540" stroke-width="1.5" />
        <ellipse cx="44" cy="51" rx="6" ry="3.6" fill="#090607" />
        <ellipse cx="66" cy="51" rx="6" ry="3.6" fill="#090607" />
        <circle cx="44" cy="51" r="1.4" fill="#e8fff5" />
        <circle cx="66" cy="51" r="1.4" fill="#e8fff5" />
        <circle cx="37" cy="61" r="6.2" fill="#c91e28" opacity=".72" />
        <circle cx="73" cy="61" r="6.2" fill="#c91e28" opacity=".72" />
        <path d="M46 68 Q55 75 64 68" fill="none" stroke="#9e0e16" stroke-width="2.1" stroke-linecap="round" />
        <path d="M22 148 L32 88 Q55 82 78 88 L88 148 Z" fill="#1b1416" stroke="#6e2024" stroke-width="1.4" />
        <path d="M44 88 L55 112 L66 88" fill="none" stroke="#b81922" stroke-width="2" />
        <text x="55" y="132" text-anchor="middle" fill="#c91e28" font-family="serif" font-size="16" opacity=".6">奠</text>
      </svg>
    </div>

    <div class="paper-doll paper-doll-right">
      <svg viewBox="0 0 110 150" width="104" height="142">
        <circle cx="29" cy="30" r="11" fill="#120c0d" stroke="#a61922" stroke-width="1.4" />
        <circle cx="81" cy="30" r="11" fill="#120c0d" stroke="#a61922" stroke-width="1.4" />
        <path d="M36 22 Q55 8 74 22 L76 40 Q55 32 34 40 Z" fill="#120c0d" />
        <ellipse cx="55" cy="54" rx="26" ry="30" fill="#dcd3c2" stroke="#5e3c3c" stroke-width="1.5" />
        <ellipse cx="44" cy="51" rx="6" ry="3.6" fill="#090607" />
        <ellipse cx="66" cy="51" rx="6" ry="3.6" fill="#090607" />
        <circle cx="44" cy="51" r="1.4" fill="#ff424c" />
        <circle cx="66" cy="51" r="1.4" fill="#ff424c" />
        <circle cx="37" cy="61" r="6.2" fill="#d9202a" opacity=".78" />
        <circle cx="73" cy="61" r="6.2" fill="#d9202a" opacity=".78" />
        <path d="M45 68 Q55 76 65 68" fill="none" stroke="#b01018" stroke-width="2.2" stroke-linecap="round" />
        <path d="M22 148 L32 88 Q55 82 78 88 L88 148 Z" fill="#3b0c10" stroke="#c89238" stroke-width="1.4" />
        <text x="55" y="132" text-anchor="middle" fill="#e2b458" font-family="serif" font-size="16" opacity=".72">囍</text>
      </svg>
    </div>

    <!-- 底部幽冥阴雾 + 游荡磷火 -->
    <div class="horror-fog"></div>
    <div class="wisp-layer">
      <span
        v-for="(w, i) in wisps"
        :key="i"
        class="ghost-wisp"
        :style="{
          left: w.left,
          bottom: w.bottom,
          width: w.size + 'px',
          height: w.size + 'px',
          animationDelay: w.delay,
          animationDuration: w.duration
        }"
      ></span>
    </div>

    <!-- 底部阴雾中缓缓经过的纸人抬棺出殡剪影（纯剪影 + 单字「奠」） -->
    <div class="funeral-procession">
      <div class="procession-track">
        <svg class="procession-svg" viewBox="0 0 760 110" width="760" height="110">
          <!-- 打白灯笼引路纸人 -->
          <g transform="translate(30,12)">
            <line x1="28" y1="16" x2="28" y2="96" stroke="#9e8f80" stroke-width="2" />
            <ellipse cx="14" cy="30" rx="10" ry="14" fill="rgba(232,226,214,.85)" stroke="#554a44" />
            <text x="14" y="34" text-anchor="middle" fill="#181212" font-size="10" font-family="serif">奠</text>
            <circle cx="42" cy="34" r="9" fill="#d4cbbd" />
            <circle cx="40" cy="36" r="2.2" fill="#c91e28" />
            <path d="M32 46 L52 46 L56 96 L28 96 Z" fill="#191214" stroke="#612124" />
          </g>
          <!-- 执招魂幡纸人 -->
          <g transform="translate(118,6)">
            <line x1="22" y1="6" x2="22" y2="102" stroke="#b89448" stroke-width="2" />
            <path d="M22 10 L42 18 L39 74 L22 68 Z" fill="rgba(220,212,198,.8)" stroke="#8c181e" />
            <circle cx="52" cy="40" r="9" fill="#d4cbbd" />
            <circle cx="49" cy="42" r="2.2" fill="#c91e28" />
            <path d="M42 52 L62 52 L66 102 L38 102 Z" fill="#191214" stroke="#612124" />
          </g>
          <!-- 吹唢呐纸人 -->
          <g transform="translate(210,16)">
            <circle cx="30" cy="30" r="9" fill="#d4cbbd" />
            <circle cx="27" cy="32" r="2.2" fill="#c91e28" />
            <path d="M21 31 L2 24 L2 36 Z" fill="#d49e3a" />
            <path d="M20 42 L40 42 L44 92 L16 92 Z" fill="#3a0d12" stroke="#c89238" />
          </g>
          <!-- 纸人抬黑漆大木棺 -->
          <g transform="translate(290,10)">
            <line x1="16" y1="62" x2="306" y2="62" stroke="#8a6530" stroke-width="4" />
            <circle cx="44" cy="40" r="9" fill="#d4cbbd" />
            <circle cx="41" cy="42" r="2.2" fill="#c91e28" />
            <path d="M34 52 L54 52 L58 98 L30 98 Z" fill="#181012" stroke="#752026" />
            <path d="M74 26 L248 34 L256 66 L68 66 Z" fill="#12080a" stroke="#b81c24" stroke-width="2" />
            <path d="M68 26 L252 34" stroke="#d8a648" stroke-width="2" />
            <rect x="86" y="37" width="22" height="22" fill="#9e1118" stroke="#e2b458" stroke-width="1" />
            <text x="97" y="53" text-anchor="middle" fill="#fbe8c0" font-size="14" font-family="serif">奠</text>
            <path d="M126 48 L234 51" stroke="rgba(216,166,72,.35)" stroke-width="1.2" stroke-dasharray="6 4" />
            <circle cx="274" cy="40" r="9" fill="#d4cbbd" />
            <circle cx="271" cy="42" r="2.2" fill="#c91e28" />
            <path d="M264 52 L284 52 L288 98 L260 98 Z" fill="#181012" stroke="#752026" />
          </g>
          <!-- 撒纸钱纸人 -->
          <g transform="translate(625,14)">
            <circle cx="34" cy="34" r="9" fill="#d4cbbd" />
            <circle cx="31" cy="36" r="2.2" fill="#c91e28" />
            <path d="M24 46 L44 46 L48 94 L20 94 Z" fill="#191214" stroke="#612124" />
            <rect x="52" y="22" width="7" height="7" fill="#d49d3b" transform="rotate(20 55 25)" />
            <circle cx="68" cy="32" r="4" fill="#e7dfd0" />
            <rect x="60" y="44" width="6" height="6" fill="#d49d3b" transform="rotate(-15 63 47)" />
            <circle cx="80" cy="24" r="3.5" fill="#e7dfd0" />
          </g>
        </svg>
      </div>
    </div>

    <!-- 点击处淡淡浮现的朱砂印 -->
    <span
      v-for="s in seals"
      :key="s.id"
      class="click-seal"
      :style="{ left: s.x + 'px', top: s.y + 'px', '--rot': s.rotate + 'deg' }"
    >
      {{ s.glyph }}
    </span>
  </div>
</template>
