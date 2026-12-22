/**
 * 向后兼容出口：统一节日状态管理已收敛至 src/season.js。
 */
import { computed } from 'vue'
import {
  availableSeason,
  christmasEnabled,
  christmasSeasonYear,
  isChristmasWindow,
  setSeasonEnabled,
  toggleSeason
} from './season.js'

export { christmasEnabled, christmasSeasonYear, isChristmasWindow }
export const christmasAvailable = computed(() => availableSeason.value === 'christmas')
export const setChristmasEnabled = setSeasonEnabled
export const toggleChristmas = toggleSeason
