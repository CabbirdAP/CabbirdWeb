/**
 * 圣诞节限定装饰状态管理：
 *   - 生效窗口：每年圣诞节（12 月 25 日）前后各 7 天，即 12 月 18 日 ~ 次年 1 月 1 日（含首尾，按本地时间）。
 *   - 调试覆盖：URL 参数 ?christmas=on|1|true 可随时预览，?christmas=off|0|false 可强制关闭。
 *   - 用户开关：仅在窗口期内显示顶栏开关，关闭偏好按圣诞季年份记录在 localStorage，次年圣诞自动重新开启。
 */

import { ref } from 'vue'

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
 * 当前圣诞季归属年份（1 月 1 日归属于上一年的圣诞季，避免跨年瞬间丢失偏好）。
 * @param {Date} [date]
 * @returns {number}
 */
export function christmasSeasonYear(date = new Date()) {
  return date.getMonth() === 0 ? date.getFullYear() - 1 : date.getFullYear()
}

function readQueryOverride() {
  if (typeof location === 'undefined') return null
  try {
    const raw = (new URLSearchParams(location.search).get('christmas') || '').trim().toLowerCase()
    if (['1', 'on', 'true', 'yes'].includes(raw)) return true
    if (['0', 'off', 'false', 'no'].includes(raw)) return false
    return null
  } catch {
    return null
  }
}

function storageKey(date = new Date()) {
  return `cabbird-christmas-${christmasSeasonYear(date)}`
}

function readStoredPreference(date = new Date()) {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(storageKey(date))
    if (raw === 'off') return false
    if (raw === 'on') return true
    return null
  } catch {
    return null
  }
}

function writeStoredPreference(enabled, date = new Date()) {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(storageKey(date), enabled ? 'on' : 'off')
  } catch {
    /* 隐私模式下忽略 */
  }
}

function syncRootAttribute(enabled) {
  if (typeof document === 'undefined') return
  if (enabled) {
    document.documentElement.setAttribute('data-season', 'christmas')
  } else {
    document.documentElement.removeAttribute('data-season')
  }
}

const now = new Date()
const queryOverride = readQueryOverride()

/** 当前是否处于圣诞季（或被 ?christmas=on 强制预览）——决定是否显示顶栏开关 */
export const christmasAvailable = ref(
  queryOverride === true || (queryOverride !== false && isChristmasWindow(now))
)

/** 当前圣诞装饰是否处于开启状态 */
export const christmasEnabled = ref(
  (() => {
    if (queryOverride === true) return true
    if (queryOverride === false) return false
    if (!isChristmasWindow(now)) return false
    const stored = readStoredPreference(now)
    return stored === null ? true : stored
  })()
)

syncRootAttribute(christmasEnabled.value)

export function setChristmasEnabled(next) {
  const value = Boolean(next)
  christmasEnabled.value = value
  syncRootAttribute(value)
  if (queryOverride === null) {
    writeStoredPreference(value)
  }
}

export function toggleChristmas() {
  setChristmasEnabled(!christmasEnabled.value)
}
