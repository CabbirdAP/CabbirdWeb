<script setup>
import { asset, downloads, meta } from '../data/site.js'
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-glow" aria-hidden="true"></div>

    <!-- 灵堂顶部素白挽幛与黑纱花球（纯图形，不加刻意文字） -->
    <div class="mourning-drape" aria-hidden="true">
      <svg class="drape-svg" viewBox="0 0 1200 66" preserveAspectRatio="none">
        <path
          d="M0 0 L1200 0 L1200 16 Q1050 60 900 16 Q750 62 600 20 Q450 62 300 16 Q150 60 0 16 Z"
          fill="rgba(220, 212, 198, .10)"
          stroke="rgba(226, 218, 204, .28)"
          stroke-width="1.1"
        />
        <path
          d="M0 0 L1200 0 L1200 9 Q1050 44 900 11 Q750 46 600 13 Q450 46 300 11 Q150 44 0 9 Z"
          fill="rgba(12, 6, 7, .85)"
          stroke="rgba(176, 22, 30, .42)"
          stroke-width="1"
        />
        <!-- 素白黑纱花球 -->
        <circle cx="600" cy="22" r="14" fill="#140e0f" stroke="#d8cfc0" stroke-width="1.4" />
        <circle cx="600" cy="22" r="8" fill="#8c0f16" stroke="#cfa14c" stroke-width="1" />
        <text x="600" y="26" text-anchor="middle" fill="#f3e5cc" font-size="10.5" font-family="serif">奠</text>
      </svg>
    </div>

    <div class="wrap hero-inner">
      <div class="hero-text">
        <h1>{{ meta.name }} <span v-if="meta.cnName" class="grad">{{ meta.cnName }}</span></h1>
        <p class="tagline">{{ meta.tagline }}</p>
        <blockquote v-if="meta.shoutout" class="hero-quote">
          <p class="hero-quote-text">{{ meta.shoutout.quote }}</p>
          <footer v-if="meta.shoutout.by" class="hero-quote-by"><cite>{{ meta.shoutout.by }}</cite></footer>
        </blockquote>

        <div class="cta">
          <a
            v-for="item in downloads"
            :key="item.key"
            class="btn"
            :class="item.key === 'github' ? 'btn-primary' : ''"
            :href="item.href"
            target="_blank"
            rel="noreferrer"
            :title="item.note"
          >
            {{ item.label }}
          </a>
        </div>
      </div>

      <div class="hero-art" aria-hidden="true">
        <!-- 缓慢旋转的八卦法阵 -->
        <svg class="bagua-halo" viewBox="0 0 240 240" width="400" height="400">
          <circle cx="120" cy="120" r="113" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4" />
          <polygon
            points="120,14 195,45 226,120 195,195 120,226 45,195 14,120 45,45"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <polygon
            points="120,28 185,55 212,120 185,185 120,212 55,185 28,120 55,55"
            fill="none"
            stroke="currentColor"
            stroke-width=".85"
            opacity=".65"
          />
          <g fill="currentColor" font-family="serif" font-size="14" text-anchor="middle">
            <text x="120" y="25">☰</text>
            <text x="186" y="53">☱</text>
            <text x="216" y="125">☲</text>
            <text x="186" y="198">☳</text>
            <text x="120" y="223">☴</text>
            <text x="54" y="198">☵</text>
            <text x="24" y="125">☶</text>
            <text x="54" y="53">☷</text>
          </g>
        </svg>

        <!-- 黑纱遗照神龛 + 传统朱砂鬼画符黄符 + 红青双烛 -->
        <div class="shrine-frame">
          <div class="mourning-bow"></div>
          <div class="talisman-sticker">
            <svg viewBox="0 0 46 132" width="42" height="122" fill="none">
              <rect x="3" y="3" width="40" height="126" stroke="#850a10" stroke-width="1.4" />
              <!-- 符头三勾 -->
              <path d="M12 14 L23 8 L34 14 M15 19 L23 14 L31 19 M12 24 L34 24" stroke="#850a10" stroke-width="1.8" stroke-linecap="round" />
              <!-- 符胆鬼画符曲折朱砂符纹 -->
              <path
                d="M23 25 C12 31 35 37 16 45 C36 52 10 58 29 66 C13 73 34 80 18 89 C32 95 14 102 23 114"
                stroke="#850a10"
                stroke-width="2.1"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path d="M11 40 L35 40 M13 61 L33 61 M12 82 L34 82 M23 26 L23 108" stroke="#850a10" stroke-width="1.2" opacity=".78" />
              <!-- 符脚朱砂印 -->
              <circle cx="23" cy="117" r="5" stroke="#850a10" stroke-width="1.5" />
            </svg>
          </div>
          <img :src="asset('logo.png')" alt="" width="360" height="360" />
          <div class="shrine-candles">
            <span class="candle candle-left"></span>
            <span class="candle candle-right"></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
