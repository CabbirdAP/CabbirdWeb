<script setup>
import { computed, ref } from 'vue'
import { plugins, pluginsSection } from '../data/site.js'

/** 分组展示顺序取自字典：面向用户 + 开发者模式 */
const GROUP_ORDER = Object.keys(pluginsSection.groups)
const CATEGORY_KEYS = Object.keys(pluginsSection.categories)

const query = ref('')
const activeCategory = ref('all')

const normalized = plugins.map((plugin) => ({
  ...plugin,
  haystack: `${plugin.name} ${plugin.text} ${plugin.tags}`.toLowerCase()
}))

const categoryCounts = computed(() => {
  const counts = { all: normalized.length }
  for (const key of CATEGORY_KEYS) {
    if (key !== 'all') counts[key] = 0
  }
  for (const plugin of normalized) {
    counts[plugin.category] = (counts[plugin.category] ?? 0) + 1
  }
  return counts
})

const categoryTabs = computed(() =>
  CATEGORY_KEYS.map((key) => ({
    key,
    label: pluginsSection.categories[key],
    count: categoryCounts.value[key] ?? 0
  })).filter((tab) => tab.key === 'all' || tab.count > 0)
)

const groups = computed(() => {
  const tokens = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const matches = (plugin) => {
    if (activeCategory.value !== 'all' && plugin.category !== activeCategory.value) return false
    return !tokens.length || tokens.every((token) => plugin.haystack.includes(token))
  }

  return GROUP_ORDER.map((key) => {
    const all = normalized.filter((plugin) => plugin.group === key)
    return {
      key,
      title: pluginsSection.groups[key],
      note: pluginsSection.groupNotes[key],
      total: all.length,
      items: all.filter(matches)
    }
  }).filter((group) => group.total > 0 && (group.items.length || (!tokens.length && activeCategory.value === 'all')))
})

const total = normalized.length
const shown = computed(() => groups.value.reduce((sum, group) => sum + group.items.length, 0))
</script>

<template>
  <section class="wrap section" id="plugins">
    <header class="section-head">
      <h2>{{ pluginsSection.title }}</h2>
      <p>{{ pluginsSection.sub }}</p>
    </header>

    <div class="search">
      <input
        v-model="query"
        type="search"
        :placeholder="pluginsSection.placeholder"
        :aria-label="pluginsSection.searchAria"
        autocomplete="off"
        @keydown.esc="query = ''"
      />
      <span class="count">{{ shown }} / {{ total }}</span>
    </div>

    <div class="plugin-filters" role="tablist" :aria-label="pluginsSection.filterAria">
      <button
        v-for="tab in categoryTabs"
        :key="tab.key"
        type="button"
        role="tab"
        class="filter-chip"
        :class="{ active: activeCategory === tab.key }"
        :aria-selected="activeCategory === tab.key"
        @click="activeCategory = tab.key"
      >
        <span>{{ tab.label }}</span>
        <span class="chip-count">{{ tab.count }}</span>
      </button>
    </div>

    <div v-for="group in groups" :key="group.key" class="plugin-group">
      <h3 class="plugin-group-title">
        {{ group.title }}
        <span class="count">{{ group.items.length }} / {{ group.total }}</span>
      </h3>
      <p class="plugin-group-note">{{ group.note }}</p>

      <div class="grid grid-3 plugin-grid">
        <article v-for="plugin in group.items" :key="plugin.name" class="plugin">
          <h3>{{ plugin.name }}</h3>
          <p :title="plugin.text">{{ plugin.text }}</p>
        </article>
      </div>
    </div>

    <p v-if="!shown" class="grid-empty">{{ pluginsSection.empty }}</p>
  </section>
</template>
