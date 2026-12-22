<script setup>
/**
 * 顶栏下方春节红灯笼与金丝中国结挂饰：
 * 使用 SVG 径向渐变暖光晕（自然衰减至 0，无任何裁切硬边），零交互干扰。
 */
const ARCH_WIDTH = 144
const CORD_TOP = 3
const CORD_CTRL_Y = 20

const arches = Array.from({ length: 10 }, (_, k) => {
  const x0 = k * ARCH_WIDTH
  const cx = x0 + ARCH_WIDTH / 2
  const x1 = x0 + ARCH_WIDTH
  return { k, x0, cx, x1 }
})

const cordPath = arches
  .map(({ k, x0, cx, x1 }) => `${k === 0 ? `M${x0},${CORD_TOP} ` : ''}Q${cx},${CORD_CTRL_Y} ${x1},${CORD_TOP}`)
  .join(' ')

const cordY = (x) => {
  const t = (x % ARCH_WIDTH) / ARCH_WIDTH
  return CORD_TOP + 2 * t * (1 - t) * (CORD_CTRL_Y - CORD_TOP)
}

/** 每段弧顶悬挂一盏主红灯笼 */
const lanterns = arches.map(({ cx }, i) => ({
  id: i,
  x: cx,
  y: Number(cordY(cx).toFixed(2)),
  delay: `${((i % 5) * 0.55).toFixed(2)}s`
}))

/** 弧段交汇处挂小型金铜钱 / 盘长结饰品 */
const knots = arches.slice(1).map(({ x0 }, i) => ({
  id: i,
  x: x0,
  y: CORD_TOP + 3
}))
</script>

<template>
  <div class="cny-garland" aria-hidden="true">
    <svg
      class="cny-garland-svg"
      viewBox="0 0 1440 62"
      preserveAspectRatio="xMidYMin slice"
      focusable="false"
    >
      <defs>
        <radialGradient id="cny-lantern-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff6b3d" stop-opacity="0.72" />
          <stop offset="48%" stop-color="#e63946" stop-opacity="0.26" />
          <stop offset="100%" stop-color="#e63946" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="cny-lantern-body" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stop-color="#ff785a" />
          <stop offset="52%" stop-color="#e02935" />
          <stop offset="100%" stop-color="#9e1220" />
        </radialGradient>
        <linearGradient id="cny-gold-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffe28a" />
          <stop offset="55%" stop-color="#f2b830" />
          <stop offset="100%" stop-color="#b87b12" />
        </linearGradient>
      </defs>

      <!-- 金丝红绳双层挂线 -->
      <path class="cny-cord-back" :d="cordPath" fill="none" stroke-width="3.2" stroke-linecap="round" />
      <path class="cny-cord-front" :d="cordPath" fill="none" stroke-width="1.4" stroke-linecap="round" />

      <!-- 节点处金铜钱与中国结 -->
      <g v-for="k in knots" :key="k.id" :transform="`translate(${k.x}, ${k.y})`">
        <line x1="0" y1="0" x2="0" y2="6" stroke="#f2b830" stroke-width="1.3" />
        <circle cx="0" cy="10" r="4.6" fill="url(#cny-gold-metal)" stroke="#8c5408" stroke-width="0.9" />
        <rect x="-1.5" y="8.5" width="3" height="3" fill="#b81d2b" />
        <path d="M-1.5,14.5 L-2.4,21 M0,14.5 L0,22 M1.5,14.5 L2.4,21" stroke="#e63946" stroke-width="1.1" stroke-linecap="round" />
      </g>

      <!-- 发光宫灯红灯笼 -->
      <g
        v-for="l in lanterns"
        :key="l.id"
        class="cny-lantern-item"
        :style="{ animationDelay: l.delay }"
        :transform="`translate(${l.x}, ${l.y})`"
      >
        <!-- 平滑径向渐变光晕（无硬边裁切） -->
        <circle class="cny-lantern-halo" cx="0" cy="15" r="24" fill="url(#cny-lantern-glow)" />
        <!-- 挂绳 -->
        <line x1="0" y1="0" x2="0" y2="5.5" stroke="#f2b830" stroke-width="1.4" />
        <!-- 上金盖 -->
        <rect x="-5.2" y="5" width="10.4" height="3" rx="1.2" fill="url(#cny-gold-metal)" />
        <!-- 红灯笼主体 + 金色灯骨 -->
        <ellipse cx="0" cy="15.5" rx="10.8" ry="8.4" fill="url(#cny-lantern-body)" />
        <ellipse cx="0" cy="15.5" rx="6.2" ry="8.2" fill="none" stroke="rgba(255, 224, 138, 0.55)" stroke-width="0.95" />
        <line x1="0" y1="7.4" x2="0" y2="23.6" stroke="rgba(255, 224, 138, 0.5)" stroke-width="0.9" />
        <!-- 暖色内光高光 -->
        <ellipse cx="-3.6" cy="13.2" rx="2.1" ry="3.6" fill="rgba(255, 240, 200, 0.36)" />
        <!-- 下金底托 -->
        <rect x="-4.8" y="23.2" width="9.6" height="2.8" rx="1.1" fill="url(#cny-gold-metal)" />
        <!-- 流苏与小金珠 -->
        <circle cx="0" cy="27.6" r="1.7" fill="#f5c24c" />
        <path
          d="M-1.8,29.2 L-3,38.5 M0,29.2 L0,40.5 M1.8,29.2 L3,38.5"
          stroke="#e63946"
          stroke-width="1.3"
          stroke-linecap="round"
        />
      </g>
    </svg>
  </div>
</template>
