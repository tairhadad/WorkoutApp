// שכבת persistence מבוססת IndexedDB (התקדמות, משקל, תמונות, מצב כללי)
import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { AppState } from '@/types'

interface Atgar15DB extends DBSchema {
  state: {
    key: string
    value: unknown
  }
  photos: {
    key: string
    value: Blob
  }
}

const DB_NAME = 'atgar15'
const DB_VERSION = 1
const STATE_KEY = 'app-state'

let dbPromise: Promise<IDBPDatabase<Atgar15DB>> | null = null

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<Atgar15DB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('state')) db.createObjectStore('state')
        if (!db.objectStoreNames.contains('photos')) db.createObjectStore('photos')
      },
    })
  }
  return dbPromise
}

export async function loadState(): Promise<Partial<AppState> | null> {
  try {
    const db = await getDB()
    const value = (await db.get('state', STATE_KEY)) as Partial<AppState> | undefined
    return value ?? null
  } catch (err) {
    console.error('loadState failed', err)
    return null
  }
}

export async function saveState(state: AppState): Promise<void> {
  try {
    const db = await getDB()
    await db.put('state', state, STATE_KEY)
  } catch (err) {
    console.error('saveState failed', err)
  }
}

export async function savePhoto(id: string, blob: Blob): Promise<void> {
  const db = await getDB()
  await db.put('photos', blob, id)
}

export async function getPhoto(id: string): Promise<Blob | undefined> {
  const db = await getDB()
  return db.get('photos', id)
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('photos', id)
}
