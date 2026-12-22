<script setup>
defineProps({
  /** 'hero' 用于首屏主视觉菜鸡徽标，'mini' 用于顶栏小图标 */
  variant: { type: String, default: 'hero' }
})
</script>

<template>
  <!-- 中式红金锦缎瓜皮小帽（呼应 logo.png 的暖深褐描边与柔和平涂质感） -->
  <svg
    class="cny-hat"
    :class="`is-${variant}`"
    viewBox="0 0 160 120"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="`cny-hat-red-${variant}`" x1="30" y1="22" x2="130" y2="86" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f24952" />
        <stop offset="55%" stop-color="#d41f2c" />
        <stop offset="100%" stop-color="#9c101d" />
      </linearGradient>
      <linearGradient :id="`cny-hat-gold-${variant}`" x1="20" y1="68" x2="140" y2="96" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffe8a3" />
        <stop offset="55%" stop-color="#f5c042" />
        <stop offset="100%" stop-color="#c98916" />
      </linearGradient>
      <linearGradient :id="`cny-hat-fur-${variant}`" x1="24" y1="74" x2="136" y2="104" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fffaf0" />
        <stop offset="72%" stop-color="#f7ecd6" />
        <stop offset="100%" stop-color="#e5d3b3" />
      </linearGradient>
    </defs>

    <!-- 右侧垂坠小红流苏 -->
    <path
      d="M84 18 C110 18 128 32 136 56"
      stroke="#e63946"
      stroke-width="3.6"
      stroke-linecap="round"
    />
    <circle cx="137" cy="59" r="4.8" fill="#f5c24c" stroke="#4c3d35" stroke-width="2.4" />
    <path
      d="M134 64 L131 78 M137 64 L137 80 M140 64 L143 78"
      stroke="#e02935"
      stroke-width="3"
      stroke-linecap="round"
    />

    <!-- 红锦缎圆帽身 -->
    <path
      d="M27 80 C28 42 52 20 80 20 C108 20 132 42 133 80 Z"
      :fill="`url(#cny-hat-red-${variant})`"
      stroke="#4c3d35"
      stroke-width="4.2"
      stroke-linejoin="round"
    />

    <!-- 瓜皮帽金色分瓣装饰线 -->
    <path
      d="M80 22 C64 36 56 56 55 78 M80 22 C96 36 104 56 105 78"
      stroke="#f7cc5c"
      stroke-width="2.4"
      stroke-linecap="round"
      opacity="0.82"
    />

    <!-- 帽前金色如意祥云额饰 -->
    <path
      d="M66 57 C66 50 73 47 80 51 C87 47 94 50 94 57 C94 63 87 66 80 63 C73 66 66 63 66 57 Z"
      :fill="`url(#cny-hat-gold-${variant})`"
      stroke="#4c3d35"
      stroke-width="2.6"
    />
    <circle cx="80" cy="56.5" r="3.2" fill="#d92632" />

    <!-- 帽顶金托红玉帽结 -->
    <ellipse cx="80" cy="20" rx="11" ry="5" :fill="`url(#cny-hat-gold-${variant})`" stroke="#4c3d35" stroke-width="3" />
    <circle cx="80" cy="13.5" r="7.2" fill="#ef424e" stroke="#4c3d35" stroke-width="3.2" />
    <circle cx="77.5" cy="11.5" r="2.1" fill="rgba(255, 255, 255, 0.72)" />

    <!-- 金边滚绳 -->
    <path
      d="M24 76 Q80 68 136 76"
      :stroke="`url(#cny-hat-gold-${variant})`"
      stroke-width="5.5"
      stroke-linecap="round"
    />

    <!-- 暖白毛绒帽檐（居中对称，贴合菜鸡额头曲线） -->
    <path
      d="M19 84 C19 73 32 69 45 73 C57 67 71 66 80 71 C89 66 103 67 115 73 C128 69 141 73 141 84 C141 94 128 99 115 95 C103 101 89 101 80 96 C71 101 57 101 45 95 C32 99 19 94 19 84 Z"
      :fill="`url(#cny-hat-fur-${variant})`"
      stroke="#4c3d35"
      stroke-width="4.2"
      stroke-linejoin="round"
    />
    <path
      d="M34 89 Q80 95 126 89"
      stroke="#d8c39e"
      stroke-width="2.4"
      stroke-linecap="round"
      opacity="0.7"
    />
  </svg>
</template>
