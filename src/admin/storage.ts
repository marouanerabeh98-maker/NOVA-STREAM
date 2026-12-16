/**
 * NOVA STREAM local data layer.
 * Data is stored in the current browser only (localStorage).
 * Les anciennes clés BOOSTORA sont migrées automatiquement vers les nouvelles.
 */
export const LOCAL_STORAGE_KEYS = {
  orders: 'novastream_orders_v1',
  products: 'novastream_plans_v1',
  settings: 'novastream_settings_v1',
} as const

const LEGACY_KEYS: Record<string, string> = {
  [LOCAL_STORAGE_KEYS.orders]: 'boostora_orders_v1',
  [LOCAL_STORAGE_KEYS.products]: 'boostora_products_v1',
  [LOCAL_STORAGE_KEYS.settings]: 'boostora_settings_v1',
}

export const DATA_UPDATED_EVENT = 'novastream:local-data-updated'

function readRaw(key: string): string | null {
  const current = window.localStorage.getItem(key)
  if (current !== null) return current
  const legacy = LEGACY_KEYS[key]
  if (!legacy) return null
  const old = window.localStorage.getItem(legacy)
  if (old !== null) window.localStorage.setItem(key, old)
  return old
}

export function readLocalCollection<T>(key: string): T[] {
  try {
    const value: unknown = JSON.parse(readRaw(key) ?? '[]')
    return Array.isArray(value) ? (value as T[]) : []
  } catch {
    return []
  }
}

export function saveLocalCollection<T>(key: string, items: T[]): void {
  window.localStorage.setItem(key, JSON.stringify(items))
  window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT, { detail: { key } }))
}

export function readLocalSettings<T extends Record<string, unknown>>(): Partial<T> {
  try {
    const value: unknown = JSON.parse(readRaw(LOCAL_STORAGE_KEYS.settings) ?? '{}')
    return value && typeof value === 'object' && !Array.isArray(value) ? (value as Partial<T>) : {}
  } catch {
    return {}
  }
}

export function saveLocalSettings<T extends Record<string, unknown>>(settings: T): void {
  window.localStorage.setItem(LOCAL_STORAGE_KEYS.settings, JSON.stringify(settings))
  window.dispatchEvent(new CustomEvent(DATA_UPDATED_EVENT, { detail: { key: LOCAL_STORAGE_KEYS.settings } }))
}
