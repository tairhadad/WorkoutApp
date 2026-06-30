// Store מרכזי (Zustand) עם hydration ושמירה אוטומטית ל-IndexedDB
import { create } from 'zustand'
import type {
  AppState,
  PhotoEntry,
  ProgressEntry,
  Settings,
  UserProfile,
  WeightEntry,
} from '@/types'
import { loadState, saveState, savePhoto, deletePhoto } from '@/lib/db'
import { PROGRAM_LENGTH } from '@/data/program'

const DEFAULT_SETTINGS: Settings = {
  voiceCountingEnabled: true, // ספירה קולית בעברית מופעלת כברירת מחדל
  soundEnabled: true,
  voiceLang: 'he',
  unlockMode: 'calendar', // יום נפתח רק ביום קלנדרי חדש
}

interface StoreActions {
  hydrated: boolean
  hydrate: () => Promise<void>
  completeOnboarding: (profile: UserProfile) => void
  updateProfile: (patch: Partial<UserProfile>) => void
  markDayComplete: (day: number, durationSec: number, effort?: ProgressEntry['perceivedEffort']) => void
  addWeight: (kg: number, date?: string) => void
  addPhoto: (blob: Blob) => Promise<void>
  removePhoto: (blobId: string) => void
  updateSettings: (patch: Partial<Settings>) => void
  resetAll: () => void
}

export type Store = AppState & StoreActions

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

function persist(get: () => Store) {
  const { profile, onboarded, progress, weights, photos, settings } = get()
  void saveState({ profile, onboarded, progress, weights, photos, settings })
}

export const useStore = create<Store>((set, get) => ({
  profile: null,
  onboarded: false,
  progress: [],
  weights: [],
  photos: [],
  settings: DEFAULT_SETTINGS,
  hydrated: false,

  hydrate: async () => {
    const saved = await loadState()
    if (saved) {
      set({
        profile: saved.profile ?? null,
        onboarded: saved.onboarded ?? false,
        progress: saved.progress ?? [],
        weights: saved.weights ?? [],
        photos: saved.photos ?? [],
        settings: { ...DEFAULT_SETTINGS, ...(saved.settings ?? {}) },
        hydrated: true,
      })
    } else {
      set({ hydrated: true })
    }
  },

  completeOnboarding: (profile) => {
    set({ profile, onboarded: true })
    if (profile.startWeightKg) {
      const w: WeightEntry = { date: todayISO(), kg: profile.startWeightKg }
      set({ weights: [w] })
    }
    persist(get)
  },

  updateProfile: (patch) => {
    const cur = get().profile
    if (!cur) return
    set({ profile: { ...cur, ...patch } })
    persist(get)
  },

  markDayComplete: (day, durationSec, effort) => {
    if (day < 1 || day > PROGRAM_LENGTH) return
    const existing = get().progress.find((p) => p.day === day)
    if (existing) return // כבר הושלם
    const entry: ProgressEntry = {
      day,
      completedAt: new Date().toISOString(),
      actualDurationSec: durationSec,
      perceivedEffort: effort,
    }
    set({ progress: [...get().progress, entry] })
    persist(get)
  },

  addWeight: (kg, date) => {
    const d = date ?? todayISO()
    const others = get().weights.filter((w) => w.date !== d)
    const weights = [...others, { date: d, kg }].sort((a, b) => a.date.localeCompare(b.date))
    set({ weights })
    const profile = get().profile
    if (profile) set({ profile: { ...profile, currentWeightKg: kg } })
    persist(get)
  },

  addPhoto: async (blob) => {
    const id = `p_${Date.now()}_${get().photos.length}`
    await savePhoto(id, blob)
    const entry: PhotoEntry = { date: todayISO(), blobId: id }
    set({ photos: [...get().photos, entry] })
    persist(get)
  },

  removePhoto: (blobId) => {
    void deletePhoto(blobId)
    set({ photos: get().photos.filter((p) => p.blobId !== blobId) })
    persist(get)
  },

  updateSettings: (patch) => {
    set({ settings: { ...get().settings, ...patch } })
    persist(get)
  },

  resetAll: () => {
    get().photos.forEach((p) => void deletePhoto(p.blobId))
    set({
      profile: null,
      onboarded: false,
      progress: [],
      weights: [],
      photos: [],
      settings: DEFAULT_SETTINGS,
    })
    persist(get)
  },
}))
