import { TIER_STORAGE_KEY } from '../constants/motion'
import type { DeviceTier } from '../types/motion.type'
import { storage } from './storage'

interface NavigatorHints {
  deviceMemory?: number
  connection?: { saveData?: boolean; effectiveType?: string }
}

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Picks the experience for this device. `?lite` / `?full` in the URL and the
 * saved preference win; otherwise weak hardware, data saver or no WebGL mean lite.
 */
export function detectTier(): DeviceTier {
  const params = new URLSearchParams(window.location.search)
  if (params.has('lite')) return 'lite'
  if (params.has('full')) return 'full'
  const saved = storage.get(TIER_STORAGE_KEY)
  if (saved === 'lite' || saved === 'full') return saved
  if (!hasWebGL()) return 'lite'
  const nav = navigator as Navigator & NavigatorHints
  if (nav.connection?.saveData) return 'lite'
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return 'lite'
  const memory = nav.deviceMemory ?? 8
  const cores = navigator.hardwareConcurrency ?? 8
  if (memory <= 2 || cores <= 2) return 'lite'
  if (memory <= 4 && cores <= 4 && window.matchMedia('(pointer: coarse)').matches) return 'lite'
  return 'full'
}

export function saveTier(tier: DeviceTier): void {
  storage.set(TIER_STORAGE_KEY, tier)
}
