<script setup>
/**
 * 顶栏下方圣诞松枝彩灯花环：
 * 结合常青松针串、冬青红果与高亮彩色灯泡，零交互干扰（pointer-events: none）。
 */
const ARCH_WIDTH = 120
const WIRE_TOP = 3
const WIRE_CTRL_Y = 20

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

/** 沿弧线分布的松针小簇 */
const sprigs = Array.from({ length: 72 }, (_, i) => {
  const x = 10 + i * 20
  const y = wireY(x)
  const tilt = (i % 2 === 0 ? -1 : 1) * (16 + (i % 3) * 8)
  return { id: i, x, y: Number(y.toFixed(2)), tilt }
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
  const y = wireY(x)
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
      viewBox="0 0 1440 38"
      preserveAspectRatio="xMidYMin slice"
      focusable="false"
    >
      <!-- 松枝底衬（双层粗细营造蓬松常青藤感） -->
      <path class="xmas-garland-back" :d="wirePath" fill="none" stroke-width="6.5" stroke-linecap="round" />
      <path class="xmas-garland-front" :d="wirePath" fill="none" stroke-width="3.2" stroke-linecap="round" />

      <!-- 松针细节 -->
      <g class="xmas-needles">
        <path
          v-for="s in sprigs"
          :key="s.id"
          d="M-4,-1 L0,5.5 L4,-1 M-2.5,0 L0,-3.5 L2.5,0"
          fill="none"
          stroke-width="1.35"
          stroke-linecap="round"
          stroke-linejoin="round"
          :transform="`translate(${s.x}, ${s.y}) rotate(${s.tilt})`"
        />
      </g>

      <!-- 弧段交汇处冬青红果 -->
      <g v-for="b in berries" :key="b.id" :transform="`translate(${b.x}, ${b.y})`">
        <circle class="xmas-berry" cx="-2.4" cy="1.8" r="2.2" />
        <circle class="xmas-berry" cx="2.4" cy="1.8" r="2.2" />
        <circle class="xmas-berry-hi" cx="0" cy="-0.4" r="2.3" />
      </g>

      <!-- 发光彩灯 -->
      <g
        v-for="bulb in bulbs"
        :key="bulb.id"
        class="xmas-bulb-group"
        :class="`tone-${bulb.tone}`"
        :style="{ animationDelay: bulb.delay }"
        :transform="`translate(${bulb.x}, ${bulb.y})`"
      >
        <circle class="xmas-bulb-halo" cx="0" cy="9.5" r="12.5" />
        <rect class="xmas-bulb-cap" x="-2.4" y="-0.6" width="4.8" height="3.6" rx="1.1" />
        <path
          class="xmas-bulb-glass"
          d="M-4.1,3.2 C-4.1,1.3 4.1,1.3 4.1,3.2 C4.6,7.6 2.8,13.2 0,13.6 C-2.8,13.2 -4.6,7.6 -4.1,3.2 Z"
        />
        <ellipse class="xmas-bulb-shine" cx="-1.3" cy="6.1" rx="1.05" ry="2.2" />
      </g>
    </svg>
  </div>
</template>
