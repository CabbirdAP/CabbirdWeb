<script setup>
import SantaHat from './SantaHat.vue'
import HeroChristmasProps from './HeroChristmasProps.vue'
import SpringHat from './SpringHat.vue'
import HeroSpringProps from './HeroSpringProps.vue'
import { christmasEnabled, springEnabled } from '../season.js'
import { asset, downloads, meta } from '../data/site.js'
</script>

<template>
  <section class="hero" id="top">
    <div class="hero-glow" aria-hidden="true"></div>

    <!-- 首屏左右垂坠圣诞装饰球（宽屏显示，零文字不抢主体） -->
    <div v-if="christmasEnabled" class="xmas-hero-ornaments" aria-hidden="true">
      <svg class="xmas-ornament is-left" viewBox="0 0 88 158" fill="none" focusable="false">
        <line x1="28" y1="0" x2="28" y2="54" stroke="var(--xmas-gold)" stroke-width="1.3" opacity=".65" />
        <rect x="22.5" y="51" width="11" height="7" rx="2" fill="var(--xmas-gold)" />
        <circle cx="28" cy="78" r="21" fill="url(#orn-red)" />
        <path d="M11 77 Q28 85 45 77" stroke="rgba(255,244,210,.55)" stroke-width="2" fill="none" />
        <circle cx="21" cy="70" r="4.5" fill="rgba(255,255,255,.32)" />

        <line x1="66" y1="0" x2="66" y2="96" stroke="var(--xmas-gold)" stroke-width="1.2" opacity=".55" />
        <rect x="61.5" y="93" width="9" height="6" rx="1.8" fill="var(--xmas-gold)" />
        <circle cx="66" cy="113" r="15" fill="url(#orn-gold)" />
        <path d="M66 105 L68 111 L74 113 L68 115 L66 121 L64 115 L58 113 L64 111 Z" fill="rgba(255,255,255,.45)" />
        <defs>
          <radialGradient id="orn-red" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ff7a7a" />
            <stop offset="55%" stop-color="#dc2d3b" />
            <stop offset="100%" stop-color="#871422" />
          </radialGradient>
          <radialGradient id="orn-gold" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffe799" />
            <stop offset="60%" stop-color="#e5a82e" />
            <stop offset="100%" stop-color="#9c640d" />
          </radialGradient>
        </defs>
      </svg>

      <svg class="xmas-ornament is-right" viewBox="0 0 88 158" fill="none" focusable="false">
        <line x1="60" y1="0" x2="60" y2="58" stroke="var(--xmas-gold)" stroke-width="1.3" opacity=".65" />
        <rect x="54.5" y="55" width="11" height="7" rx="2" fill="var(--xmas-gold)" />
        <circle cx="60" cy="82" r="20" fill="url(#orn-green)" />
        <path d="M44 82 Q60 90 76 82" stroke="rgba(255,244,210,.5)" stroke-width="2" fill="none" />
        <circle cx="53" cy="74" r="4.2" fill="rgba(255,255,255,.32)" />

        <line x1="22" y1="0" x2="22" y2="94" stroke="var(--xmas-gold)" stroke-width="1.2" opacity=".55" />
        <rect x="17.5" y="91" width="9" height="6" rx="1.8" fill="var(--xmas-gold)" />
        <circle cx="22" cy="111" r="15" fill="url(#orn-red-r)" />
        <circle cx="17" cy="105" r="3.4" fill="rgba(255,255,255,.32)" />
        <defs>
          <radialGradient id="orn-green" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#9fe870" />
            <stop offset="55%" stop-color="#489e2e" />
            <stop offset="100%" stop-color="#215416" />
          </radialGradient>
          <radialGradient id="orn-red-r" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ff7a7a" />
            <stop offset="55%" stop-color="#dc2d3b" />
            <stop offset="100%" stop-color="#871422" />
          </radialGradient>
        </defs>
      </svg>
    </div>

    <!-- 春节左右垂挂大红宫灯（宽屏显示） -->
    <div v-else-if="springEnabled" class="cny-hero-lanterns" aria-hidden="true">
      <svg class="cny-hero-lantern is-left" viewBox="0 0 96 196" fill="none" focusable="false">
        <defs>
          <radialGradient id="hl-glow-l" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ff7442" stop-opacity="0.58" />
            <stop offset="55%" stop-color="#e63946" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#e63946" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="hl-body-l" cx="38%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#ff8360" />
            <stop offset="52%" stop-color="#e02634" />
            <stop offset="100%" stop-color="#8f0f1c" />
          </radialGradient>
        </defs>
        <line x1="48" y1="0" x2="48" y2="50" stroke="#f5c24c" stroke-width="2" opacity="0.85" />
        <!-- 中国结小菱形 -->
        <path d="M48 26 L56 34 L48 42 L40 34 Z" fill="#e02634" stroke="#f5c24c" stroke-width="1.6" />
        <circle cx="48" cy="84" r="44" fill="url(#hl-glow-l)" />
        <rect x="33" y="49" width="30" height="8" rx="3" fill="#f5c24c" />
        <ellipse cx="48" cy="84" rx="31" ry="28" fill="url(#hl-body-l)" />
        <ellipse cx="48" cy="84" rx="18" ry="27.5" fill="none" stroke="rgba(255, 224, 138, 0.55)" stroke-width="1.6" />
        <line x1="48" y1="56.5" x2="48" y2="111.5" stroke="rgba(255, 224, 138, 0.5)" stroke-width="1.5" />
        <ellipse cx="37" cy="76" rx="6" ry="11" fill="rgba(255, 244, 210, 0.28)" />
        <rect x="34" y="110" width="28" height="7.5" rx="3" fill="#f5c24c" />
        <!-- 垂坠金珠与流苏 -->
        <circle cx="48" cy="123" r="4.5" fill="#f5c24c" />
        <path
          d="M42 128 L38 176 M45 128 L43 182 M48 128 L48 186 M51 128 L53 182 M54 128 L58 176"
          stroke="#e63946"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>

      <svg class="cny-hero-lantern is-right" viewBox="0 0 96 196" fill="none" focusable="false">
        <defs>
          <radialGradient id="hl-glow-r" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ff7442" stop-opacity="0.58" />
            <stop offset="55%" stop-color="#e63946" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#e63946" stop-opacity="0" />
          </radialGradient>
          <radialGradient id="hl-body-r" cx="38%" cy="35%" r="68%">
            <stop offset="0%" stop-color="#ff8360" />
            <stop offset="52%" stop-color="#e02634" />
            <stop offset="100%" stop-color="#8f0f1c" />
          </radialGradient>
        </defs>
        <line x1="48" y1="0" x2="48" y2="56" stroke="#f5c24c" stroke-width="2" opacity="0.85" />
        <path d="M48 32 L56 40 L48 48 L40 40 Z" fill="#e02634" stroke="#f5c24c" stroke-width="1.6" />
        <circle cx="48" cy="90" r="44" fill="url(#hl-glow-r)" />
        <rect x="33" y="55" width="30" height="8" rx="3" fill="#f5c24c" />
        <ellipse cx="48" cy="90" rx="31" ry="28" fill="url(#hl-body-r)" />
        <ellipse cx="48" cy="90" rx="18" ry="27.5" fill="none" stroke="rgba(255, 224, 138, 0.55)" stroke-width="1.6" />
        <line x1="48" y1="62.5" x2="48" y2="117.5" stroke="rgba(255, 224, 138, 0.5)" stroke-width="1.5" />
        <ellipse cx="37" cy="82" rx="6" ry="11" fill="rgba(255, 244, 210, 0.28)" />
        <rect x="34" y="116" width="28" height="7.5" rx="3" fill="#f5c24c" />
        <circle cx="48" cy="129" r="4.5" fill="#f5c24c" />
        <path
          d="M42 134 L38 182 M45 134 L43 188 M48 134 L48 192 M51 134 L53 188 M54 134 L58 182"
          stroke="#e63946"
          stroke-width="2.2"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <div class="wrap hero-inner">
      <div class="hero-text">
        <h1>{{ meta.name }} <span v-if="meta.cnName" class="grad">{{ meta.cnName }}</span></h1>
        <p class="tagline">{{ meta.tagline }}</p>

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
        <div class="hero-art-stage">
          <HeroChristmasProps v-if="christmasEnabled" />
          <HeroSpringProps v-else-if="springEnabled" />
          <img :src="asset('logo.png')" alt="" width="360" height="360" />
          <SantaHat v-if="christmasEnabled" variant="hero" />
          <SpringHat v-else-if="springEnabled" variant="hero" />
        </div>
      </div>
    </div>
  </section>
</template>
