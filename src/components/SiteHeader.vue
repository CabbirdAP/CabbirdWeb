<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import IconDiscord from './IconDiscord.vue'
import {
  asset,
  entry,
  links,
  meta,
  navHref,
  navItems,
  switchCode,
  switchHref,
  switchLabel,
  switchTitle,
  ui
} from '../data/site.js'

defineProps({
  /** 当前页面标识：'home'（同时用于语言切换时的同名页面跳转） */
  current: { type: String, default: 'home' }
})

const active = ref('')
const progress = ref(0)

const sectionItems = navItems.filter((item) => item.href?.startsWith('#'))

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
  document.documentElement.setAttribute('data-theme', 'dark')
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
        <img :src="asset('favicon.png')" alt="" width="28" height="28" />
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
  </header>
</template>
