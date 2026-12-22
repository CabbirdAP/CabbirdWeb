<script setup>
defineProps({
  /** 'hero' 用于首屏主视觉菜鸡徽标，'mini' 用于顶栏小图标 */
  variant: { type: String, default: 'hero' }
})
</script>

<template>
  <svg
    class="xmas-santa-hat"
    :class="`is-${variant}`"
    viewBox="0 0 180 132"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="`hat-red-${variant}`" x1="28" y1="18" x2="146" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f05353" />
        <stop offset="52%" stop-color="#d82d32" />
        <stop offset="100%" stop-color="#a81d25" />
      </linearGradient>
      <linearGradient :id="`hat-fur-${variant}`" x1="18" y1="80" x2="124" y2="112" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="72%" stop-color="#f7f4ee" />
        <stop offset="100%" stop-color="#e4dfd6" />
      </linearGradient>
    </defs>

    <!-- 红色帽身（呼应 logo.png 的暖深褐描边与柔和平涂质感） -->
    <path
      d="M28 84 C32 42 64 16 104 20 C134 23 151 42 156 64 C146 60 133 61 124 66 C115 51 98 46 80 51 C96 58 109 70 116 86 Z"
      :fill="`url(#hat-red-${variant})`"
      stroke="#4c3d35"
      stroke-width="4.2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />

    <!-- 帽身柔和亮面 -->
    <path
      d="M44 74 C49 46 72 29 102 31 C116 32 128 38 136 46 C121 38 99 35 80 42 C63 48 53 60 48 74 Z"
      fill="rgba(255, 255, 255, 0.22)"
    />

    <!-- 蓬松绒毛球 -->
    <circle
      cx="154"
      cy="69"
      r="16.5"
      :fill="`url(#hat-fur-${variant})`"
      stroke="#4c3d35"
      stroke-width="4.2"
    />
    <path
      d="M145 62 C148 57 155 56 160 59"
      stroke="#ffffff"
      stroke-width="3"
      stroke-linecap="round"
      opacity="0.85"
    />

    <!-- 蓬松白毛帽檐 -->
    <path
      d="M19 88 C18 76 30 70 43 74 C53 67 69 66 80 73 C91 67 108 68 117 77 C127 77 132 87 127 96 C123 104 111 107 101 103 C90 109 73 109 62 103 C50 109 34 107 26 100 C20 97 19 92 19 88 Z"
      :fill="`url(#hat-fur-${variant})`"
      stroke="#4c3d35"
      stroke-width="4.2"
      stroke-linejoin="round"
    />

    <!-- 帽檐浅阴影线，增加立体感 -->
    <path
      d="M32 95 C47 100 66 101 84 99 C99 98 112 95 120 90"
      stroke="#d6cfc4"
      stroke-width="2.6"
      stroke-linecap="round"
      opacity="0.7"
    />
  </svg>
</template>
