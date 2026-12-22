<script setup>
import SantaHat from './SantaHat.vue'
import HeroChristmasProps from './HeroChristmasProps.vue'
import { christmasEnabled } from '../christmas.js'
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
          <img :src="asset('logo.png')" alt="" width="360" height="360" />
          <SantaHat v-if="christmasEnabled" variant="hero" />
        </div>
      </div>
    </div>
  </section>
</template>
