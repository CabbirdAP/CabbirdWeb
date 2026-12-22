<template>
  <!-- 菜鸡脚下的春节祥云底座 + 红包金元宝 + 年桔红梅盆景 -->
  <svg
    class="cny-hero-props"
    viewBox="0 0 420 154"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="cny-pedestal-red" x1="210" y1="104" x2="210" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#e9424f" />
        <stop offset="55%" stop-color="#b81b28" />
        <stop offset="100%" stop-color="#7a0e19" />
      </linearGradient>
      <linearGradient id="cny-pedestal-gold" x1="210" y1="102" x2="210" y2="148" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffe799" />
        <stop offset="60%" stop-color="#f2b830" />
        <stop offset="100%" stop-color="#b3720e" />
      </linearGradient>
      <linearGradient id="cny-ingot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff0a6" />
        <stop offset="52%" stop-color="#f4be37" />
        <stop offset="100%" stop-color="#bd7d10" />
      </linearGradient>
      <linearGradient id="cny-env" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f24452" />
        <stop offset="100%" stop-color="#b81825" />
      </linearGradient>
    </defs>

    <!-- 红金祥云底座（承托菜鸡双脚，不遮挡脚爪） -->
    <ellipse cx="210" cy="128" rx="188" ry="21" fill="url(#cny-pedestal-red)" stroke="#f5c24c" stroke-width="2.5" opacity="0.96" />
    <path
      d="M42 128 C78 111 138 117 210 116 C282 117 342 111 378 128 C348 142 288 146 210 146 C132 146 72 142 42 128 Z"
      fill="url(#cny-pedestal-red)"
    />
    <!-- 底座鎏金祥云卷纹 -->
    <path
      d="M84 134 C104 126 124 126 142 133 C164 140 186 128 210 128 C234 128 256 140 278 133 C296 126 316 126 336 134"
      stroke="url(#cny-pedestal-gold)"
      stroke-width="2.8"
      stroke-linecap="round"
      opacity="0.88"
    />

    <!-- 左下角：立式红包 + 金元宝 + 铜钱 -->
    <g transform="translate(18, 66) rotate(-10)">
      <rect x="4" y="4" width="38" height="50" rx="6" fill="url(#cny-env)" stroke="#4c3d35" stroke-width="2.6" />
      <path d="M5 17 Q23 28 41 17" stroke="#f6c851" stroke-width="2.4" fill="none" />
      <circle cx="23" cy="23" r="6.8" fill="#f6c851" stroke="#4c3d35" stroke-width="1.8" />
      <rect x="20.5" y="20.5" width="5" height="5" fill="#d42230" />
    </g>

    <g transform="translate(48, 76) rotate(8)">
      <rect x="4" y="4" width="36" height="46" rx="5.5" fill="url(#cny-env)" stroke="#4c3d35" stroke-width="2.6" />
      <path d="M5 16 Q22 26 39 16" stroke="#f6c851" stroke-width="2.3" fill="none" />
      <circle cx="22" cy="21.5" r="6" fill="#f6c851" stroke="#4c3d35" stroke-width="1.7" />
    </g>

    <!-- 金元宝 -->
    <g transform="translate(54, 102)">
      <path
        d="M6 16 C4 8 12 8 18 12 C23 4 37 4 42 12 C48 8 56 8 54 16 C52 25 42 28 30 28 C18 28 8 25 6 16 Z"
        fill="url(#cny-ingot)"
        stroke="#4c3d35"
        stroke-width="2.4"
        stroke-linejoin="round"
      />
      <ellipse cx="30" cy="12" rx="10" ry="5.5" fill="#fff1a8" stroke="#4c3d35" stroke-width="1.8" />
    </g>

    <!-- 招财金铜钱 -->
    <g transform="translate(18, 114)">
      <circle cx="13" cy="13" r="11" fill="url(#cny-ingot)" stroke="#4c3d35" stroke-width="2.2" />
      <rect x="9.5" y="9.5" width="7" height="7" fill="#a81624" stroke="#4c3d35" stroke-width="1.4" />
    </g>

    <!-- 右下角：喜庆年桔与红梅盆景 -->
    <g transform="translate(348, 22)">
      <!-- 花盆（朱红鎏金口） -->
      <path
        d="M-24 76 L24 76 L18 106 Q0 111 -18 106 Z"
        fill="url(#cny-env)"
        stroke="#4c3d35"
        stroke-width="2.6"
        stroke-linejoin="round"
      />
      <rect x="-27" y="70" width="54" height="8.5" rx="3.5" fill="#f5c24c" stroke="#4c3d35" stroke-width="2.4" />
      <!-- 花盆正面菱形金饰 -->
      <path d="M0 83 L10 92 L0 101 L-10 92 Z" fill="#f5c24c" stroke="#4c3d35" stroke-width="1.6" />

      <!-- 苍劲梅桔枝干 -->
      <path
        d="M0 72 C-2 52 -12 36 -24 24 M0 68 C4 48 16 34 28 22 M-5 50 C-18 46 -26 52 -32 48 M4 44 C18 44 26 48 34 42 M0 54 C-2 34 2 18 4 6"
        stroke="#633c26"
        stroke-width="4.4"
        stroke-linecap="round"
        fill="none"
      />

      <!-- 翠绿年桔叶 -->
      <ellipse cx="-24" cy="40" rx="9" ry="4.5" transform="rotate(-24 -24 40)" fill="#4ca848" stroke="#4c3d35" stroke-width="1.6" />
      <ellipse cx="26" cy="36" rx="9" ry="4.5" transform="rotate(20 26 36)" fill="#3b943c" stroke="#4c3d35" stroke-width="1.6" />
      <ellipse cx="-12" cy="22" rx="8" ry="4" transform="rotate(-35 -12 22)" fill="#58b84e" stroke="#4c3d35" stroke-width="1.6" />
      <ellipse cx="14" cy="18" rx="8" ry="4" transform="rotate(30 14 18)" fill="#4ca848" stroke="#4c3d35" stroke-width="1.6" />
      <ellipse cx="0" cy="34" rx="8.5" ry="4.2" transform="rotate(-8 0 34)" fill="#58b84e" stroke="#4c3d35" stroke-width="1.6" />

      <!-- 饱满金桔 -->
      <circle cx="-18" cy="54" r="6.8" fill="#ffa32b" stroke="#4c3d35" stroke-width="2" />
      <circle cx="-20" cy="52" r="2" fill="#ffe49e" />
      <circle cx="18" cy="52" r="7" fill="#ff941a" stroke="#4c3d35" stroke-width="2" />
      <circle cx="16" cy="50" r="2" fill="#ffe49e" />
      <circle cx="-2" cy="46" r="6.5" fill="#ffa32b" stroke="#4c3d35" stroke-width="2" />
      <circle cx="24" cy="26" r="6" fill="#ff941a" stroke="#4c3d35" stroke-width="2" />

      <!-- 盛开红梅花朵 -->
      <g transform="translate(-26, 22)">
        <circle cx="0" cy="-4.5" r="3.6" fill="#ff667d" />
        <circle cx="4.3" cy="-1.4" r="3.6" fill="#ff667d" />
        <circle cx="2.6" cy="3.6" r="3.6" fill="#ff667d" />
        <circle cx="-2.6" cy="3.6" r="3.6" fill="#ff667d" />
        <circle cx="-4.3" cy="-1.4" r="3.6" fill="#ff667d" />
        <circle cx="0" cy="0" r="2.4" fill="#ffe27a" />
      </g>
      <g transform="translate(5, 6)">
        <circle cx="0" cy="-4.8" r="3.8" fill="#ff546e" />
        <circle cx="4.5" cy="-1.5" r="3.8" fill="#ff546e" />
        <circle cx="2.8" cy="3.8" r="3.8" fill="#ff546e" />
        <circle cx="-2.8" cy="3.8" r="3.8" fill="#ff546e" />
        <circle cx="-4.5" cy="-1.5" r="3.8" fill="#ff546e" />
        <circle cx="0" cy="0" r="2.5" fill="#ffe27a" />
      </g>
      <g transform="translate(34, 42) scale(0.85)">
        <circle cx="0" cy="-4.5" r="3.6" fill="#ff667d" />
        <circle cx="4.3" cy="-1.4" r="3.6" fill="#ff667d" />
        <circle cx="2.6" cy="3.6" r="3.6" fill="#ff667d" />
        <circle cx="-2.6" cy="3.6" r="3.6" fill="#ff667d" />
        <circle cx="-4.3" cy="-1.4" r="3.6" fill="#ff667d" />
        <circle cx="0" cy="0" r="2.4" fill="#ffe27a" />
      </g>

      <!-- 枝头垂挂小祈福红牌 -->
      <line x1="-29" y1="49" x2="-29" y2="57" stroke="#f5c24c" stroke-width="1.4" />
      <rect x="-34" y="56" width="10" height="14" rx="2" fill="#e63946" stroke="#f5c24c" stroke-width="1.4" />
    </g>
  </svg>
</template>
