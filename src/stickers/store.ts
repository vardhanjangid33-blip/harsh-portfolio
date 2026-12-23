import { useSyncExternalStore } from 'react'

export const stickers = [
  { id: 'work', name: 'Work' },
  { id: 'more', name: 'More work' },
  { id: 'play', name: 'Play' },
  { id: 'about', name: 'About' },
  { id: 'desk', name: 'Desk' },
  { id: 'contact', name: 'Contact' },
] as const
export type StickerId = (typeof stickers)[number]['id']

// sessionStorage forgets everything when the tab is closed, so progress lasts for this visit only.
const read = <T,>(key: string, empty: T): T => {
  try { return JSON.parse(sessionStorage.getItem(key) ?? '') } catch { return empty }
}
const write = (key: string, value: unknown) => {
  try { sessionStorage.setItem(key, JSON.stringify(value)) } catch { /* private mode: keep going without saving */ }
}

const none: StickerId[] = []
let found: StickerId[] | null = null
const load = () => (found ??= read<StickerId[]>('stickers', none).filter((id) => stickers.some((s) => s.id === id)))
const watchers = new Set<() => void>()
const subscribe = (fn: () => void) => { watchers.add(fn); return () => { watchers.delete(fn) } }

export const has = (id: StickerId) => load().includes(id)
export function earn(id: StickerId) {
  if (has(id)) return
  found = [...load(), id]
  write('stickers', found)
  watchers.forEach((fn) => fn())
}
export const useFound = () => useSyncExternalStore(subscribe, load, () => none)

/** The paper burst happens once per visit. Returns true the first time only. */
export function firstBurst() {
  if (read('burst', false)) return false
  write('burst', true)
  return true
}

// The desk sticker needs its items to have landed first.
let landed = false
const landedWatchers = new Set<() => void>()
export const deskHasLanded = () => landed
export const setDeskLanded = () => { if (!landed) { landed = true; landedWatchers.forEach((fn) => fn()) } }
export const onDeskLanded = (fn: () => void) => { landedWatchers.add(fn); return () => { landedWatchers.delete(fn) } }
