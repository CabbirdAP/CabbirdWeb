<template>
  <!-- 菜鸡脚下的冬日积雪底座 + 礼物盒 + 迷你装饰圣诞树 -->
  <svg
    class="xmas-hero-props"
    viewBox="0 0 420 150"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="hp-snow" x1="210" y1="92" x2="210" y2="148" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="68%" stop-color="#eef5ff" />
        <stop offset="100%" stop-color="#cfe0f5" />
      </linearGradient>
      <linearGradient id="hp-tree" x1="350" y1="26" x2="350" y2="116" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#43a84a" />
        <stop offset="60%" stop-color="#277935" />
        <stop offset="100%" stop-color="#185124" />
      </linearGradient>
      <linearGradient id="hp-gift-red" x1="56" y1="74" x2="96" y2="122" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f04b56" />
        <stop offset="100%" stop-color="#b81d2b" />
      </linearGradient>
      <linearGradient id="hp-gift-gold" x1="18" y1="88" x2="54" y2="124" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f7ce63" />
        <stop offset="100%" stop-color="#c98414" />
      </linearGradient>
    </defs>

    <!-- 柔和雪堆底座 -->
    <ellipse cx="210" cy="126" rx="188" ry="22" fill="url(#hp-snow)" opacity="0.96" />
    <path
      d="M32 126 C74 106 140 112 210 114 C282 116 346 105 388 124 C360 139 294 146 210 146 C126 146 60 140 32 126 Z"
      fill="url(#hp-snow)"
    />
    <path
      d="M78 126 C128 119 178 122 238 121 C290 120 332 116 362 124"
      stroke="#ffffff"
      stroke-width="3.5"
      stroke-linecap="round"
      opacity="0.85"
    />

    <!-- 左下角：金色小礼物盒 -->
    <g transform="translate(14, 86) rotate(-6)">
      <rect x="4" y="10" width="32" height="28" rx="4" fill="url(#hp-gift-gold)" stroke="#4c3d35" stroke-width="2.6" />
      <rect x="2" y="6" width="36" height="9" rx="3" fill="#ffe082" stroke="#4c3d35" stroke-width="2.6" />
      <rect x="17" y="6" width="6" height="32" fill="#e03a45" />
      <path d="M20 6 C14 -2 6 1 11 6 M20 6 C26 -2 34 1 29 6" stroke="#e03a45" stroke-width="3" stroke-linecap="round" fill="none" />
    </g>

    <!-- 左下角：红色大礼物盒 -->
    <g transform="translate(46, 70) rotate(4)">
      <rect x="5" y="13" width="44" height="36" rx="5" fill="url(#hp-gift-red)" stroke="#4c3d35" stroke-width="2.8" />
      <rect x="2" y="7" width="50" height="11" rx="3.5" fill="#f7626c" stroke="#4c3d35" stroke-width="2.8" />
      <rect x="23" y="7" width="8" height="42" fill="#f6c851" />
      <path d="M27 7 C20 -3 10 0 16 7 M27 7 C34 -3 44 0 38 7" stroke="#f6c851" stroke-width="3.4" stroke-linecap="round" fill="none" />
      <!-- 礼物顶薄积雪 -->
      <path d="M6 8 C14 4 21 9 29 6 C37 4 44 8 48 8" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.9" />
    </g>

    <!-- 右下角：迷你装饰圣诞树 -->
    <g transform="translate(346, 22)">
      <!-- 树干 -->
      <rect x="-7" y="88" width="14" height="16" rx="3" fill="#7c4f2b" stroke="#4c3d35" stroke-width="2.6" />
      <!-- 三层常青松叶 -->
      <path d="M0 44 L-40 92 Q0 99 40 92 Z" fill="url(#hp-tree)" stroke="#4c3d35" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M0 24 L-32 68 Q0 74 32 68 Z" fill="url(#hp-tree)" stroke="#4c3d35" stroke-width="2.8" stroke-linejoin="round" />
      <path d="M0 6 L-22 44 Q0 49 22 44 Z" fill="url(#hp-tree)" stroke="#4c3d35" stroke-width="2.8" stroke-linejoin="round" />

      <!-- 树梢积雪 -->
      <path d="M0 7 L-11 26 Q-5 22 0 27 Q5 22 11 26 Z" fill="#ffffff" opacity="0.92" />
      <path d="M-21 44 Q-12 40 -5 45 Q4 41 12 45 Q18 42 22 44" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round" opacity="0.88" />
      <path d="M-31 68 Q-18 63 -6 69 Q8 64 20 69 Q27 66 31 68" stroke="#ffffff" stroke-width="3.6" stroke-linecap="round" opacity="0.85" />

      <!-- 彩色金丝带 -->
      <path d="M-13 35 Q2 42 15 34 M-23 58 Q0 67 24 56 M-31 81 Q0 91 32 79" stroke="#f7cc5c" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.85" />

      <!-- 装饰彩球 -->
      <circle cx="-8" cy="34" r="3.8" fill="#ef4752" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="9" cy="40" r="3.4" fill="#f7cc5c" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="-14" cy="59" r="4" fill="#7dd3fc" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="6" cy="56" r="4.2" fill="#ef4752" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="19" cy="64" r="3.6" fill="#f7cc5c" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="-20" cy="81" r="4.2" fill="#f7cc5c" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="-1" cy="84" r="4.4" fill="#ef4752" stroke="#4c3d35" stroke-width="1.5" />
      <circle cx="20" cy="82" r="4" fill="#82d156" stroke="#4c3d35" stroke-width="1.5" />

      <!-- 树顶金色星星 -->
      <path
        d="M0 -8 L3.2 -0.5 L11 0.4 L5.2 5.6 L6.8 13.4 L0 9.4 L-6.8 13.4 L-5.2 5.6 L-11 0.4 L-3.2 -0.5 Z"
        fill="#ffd95a"
        stroke="#4c3d35"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </g>
  </svg>
</template>
