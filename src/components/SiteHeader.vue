<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import IconDiscord from './IconDiscord.vue'
import ChristmasLights from './ChristmasLights.vue'
import SantaHat from './SantaHat.vue'
import SpringGarland from './SpringGarland.vue'
import SpringHat from './SpringHat.vue'
import {
  availableSeason,
  christmasEnabled,
  seasonEnabled,
  springEnabled,
  toggleSeason
} from '../season.js'
import {
  asset,
  christmasCopy,
  entry,
  links,
  meta,
  navHref,
  navItems,
  springCopy,
  switchCode,
  switchHref,
  switchLabel,
  switchTitle,
  ui
} from '../data/site.js'

const props = defineProps({
  /** 当前页面标识：'home'（同时用于语言切换时的同名页面跳转） */
  current: { type: String, default: 'home' },
  themeToggle: { type: Boolean, default: true }
})

const theme = ref('dark')
const active = ref('')
const progress = ref(0)
const STORAGE_KEY = 'cabbird-theme'

const sectionItems = navItems.filter((item) => item.href?.startsWith('#'))
const seasonCopy = computed(() => (availableSeason.value === 'spring' ? springCopy : christmasCopy))

function applyTheme(next) {
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  const color = next === 'light' ? '#f7f8fb' : '#0b0e14'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* 隐私模式下忽略 */
  }
}

function toggleTheme() {
  applyTheme(theme.value === 'light' ? 'dark' : 'light')
}

let ticking = false

function onScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? (window.scrollY / max) * 100 : 0

  const line = window.scrollY + 96
  let current = ''
  for (const item of sectionItems) {
    const el = document.querySelector(item.href)
    if (el && el.offsetTop <= line) current = item.href
  }
  active.value = current
}

function scheduleScroll() {
  if (ticking) return
  ticking = true
  window.requestAnimationFrame(() => {
    onScroll()
    ticking = false
  })
}

onMounted(() => {
  if (props.themeToggle) {
    const query = (new URLSearchParams(location.search).get('theme') || '').toLowerCase()
    let saved = null
    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {
      /* ignore */
    }
    if (query === 'dark' || query === 'light') saved = query
    const prefersLight =
      saved === 'light' ||
      (!saved && window.matchMedia?.('(prefers-color-scheme: light)').matches)
    applyTheme(prefersLight ? 'light' : 'dark')
  }

  window.addEventListener('scroll', scheduleScroll, { passive: true })
  window.addEventListener('resize', scheduleScroll)
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', scheduleScroll)
  window.removeEventListener('resize', scheduleScroll)
})
</script>

<template>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" :href="entry('home')">
        <span class="brand-mark">
          <img :src="asset('favicon.png')" alt="" width="28" height="28" />
          <SantaHat v-if="christmasEnabled" variant="mini" />
          <SpringHat v-else-if="springEnabled" variant="mini" />
        </span>
        <span>{{ meta.name }} <b v-if="meta.cnName">{{ meta.cnName }}</b></span>
      </a>

      <nav class="nav" :aria-label="ui.navAria">
        <a
          v-for="item in navItems"
          :key="item.page || item.href"
          :href="navHref(item, current)"
          :class="{
            active: item.page ? item.page === current : active === item.href,
            'nav-accent': item.page
          }"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="topbar-actions">
        <a
          class="icon-btn lang-btn"
          :href="switchHref(current)"
          :hreflang="switchCode"
          :title="switchTitle"
          :aria-label="switchTitle"
        >
          {{ switchLabel }}
        </a>
        <button
          v-if="availableSeason"
          class="icon-btn season-toggle"
          :class="{ 'is-active': seasonEnabled, [`is-${availableSeason}`]: true }"
          type="button"
          :aria-pressed="seasonEnabled ? 'true' : 'false'"
          :aria-label="seasonEnabled ? seasonCopy.toggleOff : seasonCopy.toggleOn"
          :title="seasonCopy.toggleTitle"
          @click="toggleSeason"
        >
          <svg
            v-if="availableSeason === 'christmas'"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v18M9.6 5.4 12 7.8l2.4-2.4M9.6 18.6 12 16.2l2.4 2.4" />
            <path d="M12 3v18M9.6 5.4 12 7.8l2.4-2.4M9.6 18.6 12 16.2l2.4 2.4" transform="rotate(60 12 12)" />
            <path d="M12 3v18M9.6 5.4 12 7.8l2.4-2.4M9.6 18.6 12 16.2l2.4 2.4" transform="rotate(120 12 12)" />
          </svg>
          <svg
            v-else
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="4.5" y="2.5" width="15" height="19" rx="2.6" />
            <path d="M4.5 8.2c3.2 3.1 11.8 3.1 15 0" />
            <circle cx="12" cy="11" r="2.2" />
          </svg>
        </button>
        <button
          v-if="themeToggle"
          class="icon-btn"
          type="button"
          :aria-label="theme === 'light' ? ui.themeToDark : ui.themeToLight"
          :title="ui.themeTitle"
          @click="toggleTheme"
        >
          ◐
        </button>
        <a
          class="btn btn-discord btn-sm"
          :href="links.discord"
          target="_blank"
          rel="noreferrer"
          :title="ui.discordTitle"
          :aria-label="ui.discordTitle"
        >
          <IconDiscord :size="15" />
          <span class="btn-discord-text">{{ ui.discordLabel }}</span>
        </a>
        <a class="btn btn-ghost btn-sm" :href="links.repo" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </div>
    <div class="progress" :style="{ width: progress + '%' }" aria-hidden="true"></div>
    <ChristmasLights v-if="christmasEnabled" />
    <SpringGarland v-else-if="springEnabled" />
  </header>
</template>
