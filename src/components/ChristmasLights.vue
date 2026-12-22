<script setup>
/**
 * 顶栏下方圣诞松枝彩灯花环：
 * 使用 SVG 径向渐变光晕（自然衰减至 0，不触发 blur 裁切硬边），
 * 零交互干扰（pointer-events: none）。
 */
const ARCH_WIDTH = 120
const WIRE_TOP = 3
const WIRE_CTRL_Y = 19

const arches = Array.from({ length: 12 }, (_, k) => {
  const x0 = k * ARCH_WIDTH
  const cx = x0 + ARCH_WIDTH / 2
  const x1 = x0 + ARCH_WIDTH
  return { k, x0, cx, x1 }
})

const wirePath = arches
  .map(({ k, x0, cx, x1 }) => `${k === 0 ? `M${x0},${WIRE_TOP} ` : ''}Q${cx},${WIRE_CTRL_Y} ${x1},${WIRE_TOP}`)
  .join(' ')

const wireY = (x) => {
  const t = (x % ARCH_WIDTH) / ARCH_WIDTH
  return WIRE_TOP + 2 * t * (1 - t) * (WIRE_CTRL_Y - WIRE_TOP)
}

/** 弧线切线倾角（用于让羽状松针顺着藤蔓走向自然舒展） */
const wireAngle = (x) => {
  const t = (x % ARCH_WIDTH) / ARCH_WIDTH
  const dyDt = 2 * (1 - 2 * t) * (WIRE_CTRL_Y - WIRE_TOP)
  const rad = Math.atan2(dyDt, ARCH_WIDTH)
  return (rad * 180) / Math.PI
}

/** 细腻羽状松针簇 */
const sprigs = Array.from({ length: 90 }, (_, i) => {
  const x = 8 + i * 16
  return {
    id: i,
    x,
    y: Number(wireY(x).toFixed(2)),
    angle: Number(wireAngle(x).toFixed(1))
  }
})

/** 节点处的冬青红果装饰 */
const berries = arches.slice(1).map(({ x0 }, i) => ({
  id: i,
  x: x0,
  y: WIRE_TOP + 2
}))

const tones = ['red', 'gold', 'green', 'ice']

const bulbs = Array.from({ length: 24 }, (_, i) => {
  const x = 30 + i * 60
  const y = wireY(x) + 2.4
  return {
    id: i,
    x,
    y: Number(y.toFixed(2)),
    tone: tones[i % tones.length],
    delay: `${((i % 6) * 0.42).toFixed(2)}s`
  }
})
</script>

<template>
  <div class="xmas-lights" aria-hidden="true">
    <svg
      class="xmas-lights-svg"
      viewBox="0 0 1440 52"
      preserveAspectRatio="xMidYMin slice"
      focusable="false"
    >
      <defs>
        <radialGradient id="xmas-halo-red" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff4d5a" stop-opacity="0.72" />
          <stop offset="45%" stop-color="#ff4d5a" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#ff4d5a" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="xmas-halo-gold" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f5c24c" stop-opacity="0.72" />
          <stop offset="45%" stop-color="#f5c24c" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#f5c24c" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="xmas-halo-green" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7be054" stop-opacity="0.68" />
          <stop offset="45%" stop-color="#7be054" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#7be054" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="xmas-halo-ice" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.68" />
          <stop offset="45%" stop-color="#7dd3fc" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- 松枝底衬 -->
      <path class="xmas-garland-back" :d="wirePath" fill="none" stroke-width="5.2" stroke-linecap="round" />
      <path class="xmas-garland-front" :d="wirePath" fill="none" stroke-width="2.4" stroke-linecap="round" />

      <!-- 羽状松针（沿切线自然斜展） -->
      <g class="xmas-needles">
        <path
          v-for="s in sprigs"
          :key="s.id"
          d="M-3,0 L-6,-4.2 M-3,0 L-6,4.2 M3,0 L6,-4.2 M3,0 L6,4.2"
          fill="none"
          stroke-width="1.25"
          stroke-linecap="round"
          :transform="`translate(${s.x}, ${s.y}) rotate(${s.angle})`"
        />
      </g>

      <!-- 弧段交汇处冬青红果 -->
      <g v-for="b in berries" :key="b.id" :transform="`translate(${b.x}, ${b.y})`">
        <circle class="xmas-berry" cx="-2.4" cy="1.8" r="2.1" />
        <circle class="xmas-berry" cx="2.4" cy="1.8" r="2.1" />
        <circle class="xmas-berry-hi" cx="0" cy="-0.4" r="2.2" />
      </g>

      <!-- 发光彩灯（径向渐变光晕无裁切边，清晰挂于松枝下方） -->
      <g
        v-for="bulb in bulbs"
        :key="bulb.id"
        class="xmas-bulb-group"
        :class="`tone-${bulb.tone}`"
        :style="{ animationDelay: bulb.delay }"
        :transform="`translate(${bulb.x}, ${bulb.y})`"
      >
        <circle class="xmas-bulb-halo" cx="0" cy="10.5" r="16.5" :fill="`url(#xmas-halo-${bulb.tone})`" />
        <rect class="xmas-bulb-cap" x="-2.3" y="-0.6" width="4.6" height="3.8" rx="1.1" />
        <path
          class="xmas-bulb-glass"
          d="M-3.8,3.6 C-3.8,1.9 3.8,1.9 3.8,3.6 C4.3,7.9 2.6,13.4 0,13.8 C-2.6,13.4 -4.3,7.9 -3.8,3.6 Z"
        />
        <ellipse class="xmas-bulb-shine" cx="-1.2" cy="6.6" rx="0.95" ry="2.1" />
      </g>
    </svg>
  </div>
</template>
