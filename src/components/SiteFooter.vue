<script setup>
import { asset, copyright, footer, links, meta } from '../data/site.js'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <!-- 灵堂古铜香炉与三炷长明香（纯图形，无刻意文案） -->
    <div class="incense-altar" aria-hidden="true">
      <svg class="incense-svg" viewBox="0 0 140 86" width="128" height="78">
        <path class="incense-smoke s1" d="M56 36 C51 24 62 16 54 4" />
        <path class="incense-smoke s2" d="M70 30 C76 18 65 12 72 2" />
        <path class="incense-smoke s3" d="M84 36 C89 24 78 16 86 4" />
        <line x1="58" y1="62" x2="56" y2="38" stroke="currentColor" stroke-width="2" opacity=".78" />
        <line x1="70" y1="62" x2="70" y2="32" stroke="currentColor" stroke-width="2" opacity=".88" />
        <line x1="82" y1="62" x2="84" y2="38" stroke="currentColor" stroke-width="2" opacity=".78" />
        <circle class="incense-ember" cx="56" cy="38" r="2.2" />
        <circle class="incense-ember" cx="70" cy="32" r="2.4" />
        <circle class="incense-ember" cx="84" cy="38" r="2.2" />
        <path
          d="M42 62 L98 62 C97 74 88 80 70 80 C52 80 43 74 42 62 Z"
          fill="rgba(26, 12, 12, .94)"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <path d="M36 62 L104 62" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
        <path d="M40 65 C34 65 34 73 43 73 M100 65 C106 65 106 73 97 73" fill="none" stroke="currentColor" stroke-width="1.4" />
        <text x="70" y="75" text-anchor="middle" fill="currentColor" font-size="10" font-family="serif" opacity=".75">奠</text>
      </svg>
    </div>

    <div class="wrap footer-inner">
      <div class="footer-brand">
        <img :src="asset('favicon.png')" alt="" width="32" height="32" />
        <div>
          <strong>{{ meta.name }} <b v-if="meta.cnName">{{ meta.cnName }}</b></strong>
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
