<script setup>
import { christmasEnabled, springEnabled } from '../season.js'
import { asset, copyright, footer, links, meta } from '../data/site.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div v-if="christmasEnabled" class="xmas-footer-ridge" aria-hidden="true">
      <svg viewBox="0 0 1440 84" preserveAspectRatio="none" focusable="false">
        <!-- 远景积雪丘陵 -->
        <path
          class="xmas-ridge-back"
          d="M0,84 L0,52 Q160,26 360,46 T740,38 T1120,48 T1440,34 L1440,84 Z"
        />

        <!-- 带积雪与彩灯星顶的圣诞松树群 -->
        <g class="xmas-tree" transform="translate(118, 44)">
          <polygon class="xmas-pine-body" points="0,-34 -18,6 18,6" />
          <polygon class="xmas-pine-body" points="0,-24 -22,12 22,12" />
          <polygon class="xmas-pine-snow" points="0,-34 -9,-15 -3,-18 0,-13 4,-18 9,-15" />
          <circle class="xmas-tree-star" cx="0" cy="-35.5" r="2.6" />
          <circle class="xmas-tree-dot is-red" cx="-5" cy="-7" r="2" />
          <circle class="xmas-tree-dot is-gold" cx="6" cy="-2" r="1.9" />
          <circle class="xmas-tree-dot is-red" cx="3" cy="5" r="1.8" />
        </g>

        <g class="xmas-tree" transform="translate(166, 50) scale(0.76)">
          <polygon class="xmas-pine-body" points="0,-34 -18,6 18,6" />
          <polygon class="xmas-pine-body" points="0,-24 -22,12 22,12" />
          <polygon class="xmas-pine-snow" points="0,-34 -9,-15 -3,-18 0,-13 4,-18 9,-15" />
          <circle class="xmas-tree-dot is-gold" cx="-4" cy="-5" r="2.2" />
          <circle class="xmas-tree-dot is-red" cx="6" cy="2" r="2.1" />
        </g>

        <g class="xmas-tree" transform="translate(692, 42) scale(0.85)">
          <polygon class="xmas-pine-body" points="0,-34 -18,6 18,6" />
          <polygon class="xmas-pine-body" points="0,-24 -22,12 22,12" />
          <polygon class="xmas-pine-snow" points="0,-34 -9,-15 -3,-18 0,-13 4,-18 9,-15" />
          <circle class="xmas-tree-star" cx="0" cy="-35.5" r="2.5" />
          <circle class="xmas-tree-dot is-red" cx="-5" cy="-4" r="2" />
          <circle class="xmas-tree-dot is-gold" cx="5" cy="3" r="2" />
        </g>

        <g class="xmas-tree" transform="translate(1254, 46) scale(0.78)">
          <polygon class="xmas-pine-body" points="0,-34 -18,6 18,6" />
          <polygon class="xmas-pine-body" points="0,-24 -22,12 22,12" />
          <polygon class="xmas-pine-snow" points="0,-34 -9,-15 -3,-18 0,-13 4,-18 9,-15" />
          <circle class="xmas-tree-dot is-gold" cx="4" cy="-6" r="2.1" />
          <circle class="xmas-tree-dot is-red" cx="-5" cy="2" r="2.1" />
        </g>

        <g class="xmas-tree" transform="translate(1306, 44)">
          <polygon class="xmas-pine-body" points="0,-36 -19,6 19,6" />
          <polygon class="xmas-pine-body" points="0,-24 -23,12 23,12" />
          <polygon class="xmas-pine-snow" points="0,-36 -10,-16 -3,-19 0,-14 4,-19 10,-16" />
          <circle class="xmas-tree-star" cx="0" cy="-37.5" r="2.8" />
          <circle class="xmas-tree-dot is-red" cx="-6" cy="-8" r="2" />
          <circle class="xmas-tree-dot is-gold" cx="6" cy="-1" r="2" />
          <circle class="xmas-tree-dot is-red" cx="-2" cy="6" r="1.9" />
        </g>

        <!-- 中层纯白厚积雪坡 -->
        <path
          class="xmas-ridge-snow"
          d="M0,84 L0,60 C180,40 340,62 520,49 C700,36 880,60 1080,46 C1240,35 1360,52 1440,44 L1440,84 Z"
        />
        <!-- 前景与页脚无缝融合的积雪过渡 -->
        <path
          class="xmas-ridge-front"
          d="M0,84 L0,69 C220,56 440,74 700,63 C960,52 1210,72 1440,60 L1440,84 Z"
        />
      </svg>
    </div>

    <div v-else-if="springEnabled" class="cny-footer-ridge" aria-hidden="true">
      <svg viewBox="0 0 1440 88" preserveAspectRatio="none" focusable="false">
        <defs>
          <radialGradient id="cny-ft-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ff8547" stop-opacity="0.7" />
            <stop offset="100%" stop-color="#ff8547" stop-opacity="0" />
          </radialGradient>
        </defs>
        <!-- 远景祥云山峦轮廓 -->
        <path
          class="cny-ridge-back"
          d="M0,88 L0,56 Q190,30 390,50 T780,44 T1150,52 T1440,38 L1440,88 Z"
        />

        <!-- 左侧中式飞檐亭阁剪影 + 挂灯 -->
        <g class="cny-pavilion" transform="translate(150, 44)">
          <path d="M-46,8 Q-20,4 0,-12 Q20,4 46,8 Q24,11 0,6 Q-24,11 -46,8 Z" />
          <path d="M-32,-2 Q-14,-5 0,-18 Q14,-5 32,-2 Q16,0 0,-4 Q-16,0 -32,-2 Z" />
          <rect x="-22" y="8" width="5" height="24" />
          <rect x="17" y="8" width="5" height="24" />
          <rect x="-26" y="7" width="52" height="4" />
          <!-- 檐角小红灯笼 -->
          <circle cx="-38" cy="15" r="9" fill="url(#cny-ft-glow)" />
          <circle cx="38" cy="15" r="9" fill="url(#cny-ft-glow)" />
          <ellipse cx="-38" cy="15" rx="3.4" ry="4.2" fill="#ff4d5a" />
          <ellipse cx="38" cy="15" rx="3.4" ry="4.2" fill="#ff4d5a" />
        </g>

        <!-- 右侧中式飞檐阁楼剪影 + 挂灯 -->
        <g class="cny-pavilion" transform="translate(1276, 46) scale(0.92)">
          <path d="M-50,8 Q-22,3 0,-14 Q22,3 50,8 Q26,11 0,6 Q-26,11 -50,8 Z" />
          <path d="M-34,-3 Q-14,-6 0,-20 Q14,-6 34,-3 Q16,0 0,-5 Q-16,0 -34,-3 Z" />
          <rect x="-24" y="8" width="5" height="24" />
          <rect x="19" y="8" width="5" height="24" />
          <rect x="-28" y="7" width="56" height="4" />
          <circle cx="-42" cy="15" r="9" fill="url(#cny-ft-glow)" />
          <circle cx="42" cy="15" r="9" fill="url(#cny-ft-glow)" />
          <ellipse cx="-42" cy="15" rx="3.4" ry="4.2" fill="#ff4d5a" />
          <ellipse cx="42" cy="15" rx="3.4" ry="4.2" fill="#ff4d5a" />
        </g>

        <!-- 中层暖红金祥云带 -->
        <path
          class="cny-ridge-mid"
          d="M0,88 L0,64 C130,48 250,50 360,64 C470,48 610,46 730,62 C860,46 1000,48 1120,64 C1230,48 1345,50 1440,60 L1440,88 Z"
        />
        <!-- 鎏金祥云描边线 -->
        <path
          class="cny-ridge-gold-line"
          d="M0,64 C130,48 250,50 360,64 C470,48 610,46 730,62 C860,46 1000,48 1120,64 C1230,48 1345,50 1440,60"
          fill="none"
          stroke-width="2"
        />
        <!-- 与页脚底色无缝融合的前景云波 -->
        <path
          class="cny-ridge-front"
          d="M0,88 L0,73 C210,60 440,76 720,67 C990,58 1230,76 1440,66 L1440,88 Z"
        />
      </svg>
    </div>

    <div class="wrap footer-inner">
      <div class="footer-brand">
        <img :src="asset('favicon.png')" alt="" width="32" height="32" />
        <div>
          <strong>{{ meta.name }}<template v-if="meta.cnName"> {{ meta.cnName }}</template></strong>
          <p class="muted small">{{ meta.tagline }}</p>
        </div>
      </div>

      <div class="footer-links">
        <div>
          <h4>{{ footer.project }}</h4>
          <a :href="links.repo" target="_blank" rel="noreferrer">{{ footer.source }}</a>
          <a :href="links.releases" target="_blank" rel="noreferrer">{{ footer.releases }}</a>
          <a :href="links.license" target="_blank" rel="noreferrer">{{ footer.license }}</a>
          <a :href="links.notice" target="_blank" rel="noreferrer">{{ footer.notice }}</a>
        </div>
        <div>
          <h4>{{ footer.docs }}</h4>
          <a :href="links.userGuide" target="_blank" rel="noreferrer">{{ footer.userGuide }}</a>
          <a :href="links.developerGuide" target="_blank" rel="noreferrer">{{ footer.developerGuide }}</a>
          <a :href="links.apiReference" target="_blank" rel="noreferrer">{{ footer.apiReference }}</a>
        </div>
        <div>
          <h4>{{ footer.community }}</h4>
          <a :href="links.discord" target="_blank" rel="noreferrer">{{ footer.discord }}</a>
          <a :href="links.issues" target="_blank" rel="noreferrer">{{ footer.issues }}</a>
        </div>
      </div>
    </div>

    <div class="wrap footer-bottom">
      <p class="muted small">{{ copyright(year) }}</p>
    </div>
  </footer>
</template>
