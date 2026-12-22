/**
 * 站点年度限定节日装饰状态管理：
 *   - 圣诞季（christmas）：每年圣诞节（12 月 25 日）前后一周，即 12 月 18 日 ~ 次年 1 月 1 日（含首尾）。
 *   - 春节季（spring）：每年农历大年初一前一周至大年初九（即 [正月初一 - 7 天, 正月初一 + 8 天]，含首尾）。
 *   - 调试预览：支持 URL 参数 ?season=spring|christmas|off，以及 ?spring=on|off、?christmas=on|off。
 *   - 用户开关：仅在节日窗口期内显示顶栏开关，关闭偏好按节日与年份记录在 localStorage，次年同节日自动重新开启。
 */

import { computed, ref } from 'vue'

/**
 * 2025–2040 年农历正月初一（大年初一）公历日期表（月从 1 开始）。
 * 以中国科学院紫金山天文台 GB/T 33661-2017 标准历算为准（避免部分运行时 ICU 朔时刻几分钟偏差导致 2027/2030 差一天）。
 */
const SPRING_FESTIVAL_TABLE = {
  2025: [1, 29],
  2026: [2, 17],
  2027: [2, 6],
  2028: [1, 26],
  2029: [2, 13],
  2030: [2, 3],
  2031: [1, 23],
  2032: [2, 11],
  2033: [1, 31],
  2034: [2, 19],
  2035: [2, 8],
  2036: [1, 28],
  2037: [2, 15],
  2038: [2, 4],
  2039: [1, 24],
  2040: [2, 12]
}

const MS_PER_DAY = 86_400_000
const springDateCache = new Map()

/**
 * 获取指定公历年份对应的农历正月初一（本地零点）。
 * 2025–2040 走权威静态表；更远年份回退到标准 Intl 中国农历历法计算。
 * @param {number} year
 * @returns {Date | null}
 */
export function getSpringFestivalDate(year) {
  if (springDateCache.has(year)) return springDateCache.get(year)

  const preset = SPRING_FESTIVAL_TABLE[year]
  if (preset) {
    const date = new Date(year, preset[0] - 1, preset[1])
    springDateCache.set(year, date)
    return date
  }

  try {
    const fmt = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
      timeZone: 'Asia/Shanghai',
      month: 'numeric',
      day: 'numeric'
    })
    for (let offset = 0; offset <= 36; offset += 1) {
      // 大年初一恒在公历 1 月 21 日 ~ 2 月 20 日之间
      const probeUtc = new Date(Date.UTC(year, 0, 19 + offset, 4, 0, 0))
      const parts = fmt.formatToParts(probeUtc)
      let lunarMonth = ''
      let lunarDay = ''
      for (const part of parts) {
        if (part.type === 'month') lunarMonth = part.value
        else if (part.type === 'day') lunarDay = part.value
      }
      if (lunarMonth === '1' && lunarDay === '1') {
        const date = new Date(year, probeUtc.getUTCMonth(), probeUtc.getUTCDate())
        springDateCache.set(year, date)
        return date
      }
    }
  } catch {
    /* 不支持 u-ca-chinese 的极旧运行环境：安全降级为空 */
  }

  springDateCache.set(year, null)
  return null
}

/**
 * 判断指定日期是否处于圣诞节（12 月 25 日）前后一周内（12 月 18 日 ~ 1 月 1 日）。
 * @param {Date} [date]
 * @returns {boolean}
 */
export function isChristmasWindow(date = new Date()) {
  const month = date.getMonth() // 0 = Jan, 11 = Dec
  const day = date.getDate()
  return (month === 11 && day >= 18) || (month === 0 && day <= 1)
}

/**
 * 判断指定日期是否处于中国春节窗口内：大年初一前一周（-7 天）至大年初九（+8 天），含首尾。
 * @param {Date} [date]
 * @returns {boolean}
 */
export function isSpringFestivalWindow(date = new Date()) {
  const cny = getSpringFestivalDate(date.getFullYear())
  if (!cny) return false
  const localMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  const diffDays = Math.round((localMidnight.getTime() - cny.getTime()) / MS_PER_DAY)
  return diffDays >= -7 && diffDays <= 8
}

/**
 * 返回指定日期自然命中的节日标识：'christmas' | 'spring' | null。
 * @param {Date} [date]
 * @returns {'christmas' | 'spring' | null}
 */
export function detectNaturalSeason(date = new Date()) {
  if (isChristmasWindow(date)) return 'christmas'
  if (isSpringFestivalWindow(date)) return 'spring'
  return null
}

/** 当前圣诞季归属年份（1 月 1 日归属于上一年的圣诞季） */
export function christmasSeasonYear(date = new Date()) {
  return date.getMonth() === 0 ? date.getFullYear() - 1 : date.getFullYear()
}

function seasonYear(season, date = new Date()) {
  return season === 'christmas' ? christmasSeasonYear(date) : date.getFullYear()
}

function parseBoolParam(raw) {
  const value = String(raw || '').trim().toLowerCase()
  if (['1', 'on', 'true', 'yes'].includes(value)) return true
  if (['0', 'off', 'false', 'no'].includes(value)) return false
  return null
}

/**
 * 解析 URL 覆盖参数：
 *   - ?season=spring|cny|christmas|xmas|off
 *   - ?spring=on|off / ?cny=on|off
 *   - ?christmas=on|off
 * 返回 { hasOverride, season }。
 */
function readQueryOverride() {
  if (typeof location === 'undefined') return { hasOverride: false, season: null }
  try {
    const params = new URLSearchParams(location.search)

    const seasonParam = (params.get('season') || '').trim().toLowerCase()
    if (seasonParam) {
      if (['spring', 'cny', 'newyear', 'lunar'].includes(seasonParam)) {
        return { hasOverride: true, season: 'spring' }
      }
      if (['christmas', 'xmas'].includes(seasonParam)) {
        return { hasOverride: true, season: 'christmas' }
      }
      if (['off', 'none', '0', 'false'].includes(seasonParam)) {
        return { hasOverride: true, season: null }
      }
    }

    const springFlag = parseBoolParam(params.get('spring') ?? params.get('cny'))
    if (springFlag === true) return { hasOverride: true, season: 'spring' }
    if (springFlag === false) return { hasOverride: true, season: null }

    const christmasFlag = parseBoolParam(params.get('christmas'))
    if (christmasFlag === true) return { hasOverride: true, season: 'christmas' }
    if (christmasFlag === false) return { hasOverride: true, season: null }

    return { hasOverride: false, season: null }
  } catch {
    return { hasOverride: false, season: null }
  }
}

function storageKey(season, date = new Date()) {
  const year = seasonYear(season, date)
  return season === 'christmas' ? `cabbird-christmas-${year}` : `cabbird-season-${season}-${year}`
}

function readStoredPreference(season, date = new Date()) {
  if (!season || typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(storageKey(season, date))
    if (raw === 'off') return false
    if (raw === 'on') return true
    return null
  } catch {
    return null
  }
}

function writeStoredPreference(season, enabled, date = new Date()) {
  if (!season || typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(storageKey(season, date), enabled ? 'on' : 'off')
  } catch {
    /* 隐私模式下忽略 */
  }
}

function syncRootAttribute(season) {
  if (typeof document === 'undefined') return
  if (season) {
    document.documentElement.setAttribute('data-season', season)
  } else {
    document.documentElement.removeAttribute('data-season')
  }
}

const now = new Date()
const query = readQueryOverride()
const naturalSeason = detectNaturalSeason(now)

/** 当前可切换的节日（窗口期自然命中，或被 URL 参数强制预览） */
export const availableSeason = ref(query.hasOverride ? query.season : naturalSeason)

/** 当前实际激活的节日（用户手动关闭时为 null） */
export const activeSeason = ref(
  (() => {
    if (query.hasOverride) return query.season
    if (!naturalSeason) return null
    const stored = readStoredPreference(naturalSeason, now)
    return stored === false ? null : naturalSeason
  })()
)

export const seasonEnabled = computed(() => activeSeason.value !== null)
export const christmasEnabled = computed(() => activeSeason.value === 'christmas')
export const springEnabled = computed(() => activeSeason.value === 'spring')

syncRootAttribute(activeSeason.value)

export function setSeasonEnabled(next) {
  const target = availableSeason.value
  if (!target) return
  const enabled = Boolean(next)
  activeSeason.value = enabled ? target : null
  syncRootAttribute(activeSeason.value)
  if (!query.hasOverride) {
    writeStoredPreference(target, enabled)
  }
}

export function toggleSeason() {
  setSeasonEnabled(!seasonEnabled.value)
}

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, summary, label, pre, code, [role="button"], [tabindex]'

/**
 * 判断按下事件是否落在页面空白区域（避开链接、按钮、表单、折叠标题等交互控件，
 * 改用 pointerdown 且不拦截连点选区，确保高频连续点击每次都即时触发）。
 * @param {PointerEvent} event
 * @returns {boolean}
 */
export function isBlankPointerDown(event) {
  if (!event || !event.isPrimary || event.defaultPrevented) return false
  if (event.pointerType === 'mouse' && event.button !== 0) return false
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  const target = event.target
  if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) return false
  return true
}
