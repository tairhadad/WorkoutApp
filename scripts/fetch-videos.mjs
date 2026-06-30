// מוריד קליפ וידאו חופשי (Pexels) לכל תרגיל אל public/exercises/<id>.mp4
// ובונה את src/data/exerciseVideos.ts.
//
// שימוש:
//   PEXELS_API_KEY=xxxx node scripts/fetch-videos.mjs
//   או:  node scripts/fetch-videos.mjs <API_KEY>
//
// מפתח חינמי: https://www.pexels.com/api/  (התחברות → Your API Key)
// הקליפים מנוגנים מושתקים באפליקציה — אין צורך בשמע.

import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'public', 'exercises')
const MAP_FILE = path.join(ROOT, 'src', 'data', 'exerciseVideos.ts')

// תומך בשני מקורות חופשיים: Pexels ו-Pixabay. אפשר לספק אחד או שניהם.
//   PEXELS_API_KEY=xxx PIXABAY_API_KEY=yyy node scripts/fetch-videos.mjs
const PEXELS_KEY = process.env.PEXELS_API_KEY || ''
const PIXABAY_KEY = process.env.PIXABAY_API_KEY || process.argv[2] || ''
if (!PEXELS_KEY && !PIXABAY_KEY) {
  console.error('חסר מפתח. הרץ עם PEXELS_API_KEY ו/או PIXABAY_API_KEY.')
  process.exit(1)
}

// שאילתת חיפוש לכל תרגיל (אנגלית)
const QUERIES = {
  'jumping-jacks': 'jumping jacks exercise',
  'high-knees': 'high knees running exercise',
  'arm-circles': 'arm circles warm up',
  'march-in-place': 'marching in place exercise',
  'hip-circles': 'hip mobility warm up',
  crunches: 'crunches abs exercise',
  'bicycle-crunches': 'bicycle crunches exercise',
  'leg-raises': 'lying leg raises exercise',
  plank: 'plank exercise',
  'side-plank': 'side plank exercise',
  'mountain-climbers': 'mountain climbers exercise',
  'russian-twists': 'russian twist exercise',
  'flutter-kicks': 'flutter kicks exercise',
  'v-ups': 'v ups abs exercise',
  'dead-bug': 'dead bug core exercise',
  'knee-push-ups': 'knee push ups',
  'push-ups': 'push ups exercise',
  'incline-push-ups': 'incline push ups',
  'diamond-push-ups': 'diamond push ups',
  'pike-push-ups': 'pike push ups shoulders',
  'tricep-dips': 'tricep dips floor',
  superman: 'superman back exercise',
  squats: 'bodyweight squats exercise',
  lunges: 'lunges exercise',
  'jump-squats': 'jump squats exercise',
  'jumping-lunges': 'jumping lunges exercise',
  'glute-bridge': 'glute bridge exercise',
  'wall-sit': 'wall sit exercise',
  'calf-raises': 'calf raises exercise',
  'side-lunges': 'side lunge exercise',
  burpees: 'burpees exercise',
  'skater-jumps': 'skater jumps lateral exercise',
  'child-pose': 'child pose yoga stretch',
  'cobra-stretch': 'cobra pose yoga stretch',
  'hamstring-stretch': 'hamstring stretch',
  'quad-stretch': 'quadriceps stretch standing',
  'cat-cow': 'cat cow yoga stretch',
}

const FALLBACK_QUERY = 'home workout exercise'

// תרגילים עם התנגשות-מילים שמחזירה תוצאות לא רלוונטיות — תמיד אנימציה
const SKIP = new Set([
  'superman', 'skater-jumps', 'wall-sit', 'cat-cow',
  'march-in-place', 'hip-circles', 'flutter-kicks',
])

// קליפים שנבחרו ידנית (Pexels id) — עוקפים חיפוש
const PINNED = {
  squats: 'https://videos.pexels.com/video-files/8837221/8837221-sd_338_640_25fps.mp4',
}

function pickFile(videoFiles) {
  // מעדיף mp4 קטן-בינוני (גובה 540–960) לחיסכון בנפח
  const mp4 = videoFiles.filter((f) => f.file_type === 'video/mp4' && f.link)
  if (!mp4.length) return null
  const scored = mp4
    .map((f) => ({ f, h: f.height || 0 }))
    .sort((a, b) => {
      const sa = Math.abs((a.h || 720) - 720)
      const sb = Math.abs((b.h || 720) - 720)
      return sa - sb
    })
  return scored[0].f.link
}

async function searchPexels(query) {
  const url =
    'https://api.pexels.com/videos/search?per_page=8&size=small&query=' +
    encodeURIComponent(query)
  const res = await fetch(url, { headers: { Authorization: PEXELS_KEY } })
  if (!res.ok) {
    if (res.status === 429) throw new Error('rate-limit')
    return null
  }
  const data = await res.json()
  for (const v of data.videos || []) {
    const link = pickFile(v.video_files || [])
    if (link) return link
  }
  return null
}

function pickPixabay(videos) {
  // אובייקט עם large/medium/small/tiny — מעדיף medium/small
  const order = ['medium', 'small', 'large', 'tiny']
  for (const k of order) {
    if (videos[k]?.url) return videos[k].url
  }
  return null
}

async function searchPixabay(query) {
  const url =
    'https://pixabay.com/api/videos/?safesearch=true&per_page=6&video_type=all&key=' +
    encodeURIComponent(PIXABAY_KEY) +
    '&q=' +
    encodeURIComponent(query)
  const res = await fetch(url)
  if (!res.ok) {
    if (res.status === 429) throw new Error('rate-limit')
    return null
  }
  const data = await res.json()
  for (const hit of data.hits || []) {
    const link = pickPixabay(hit.videos || {})
    if (link) return link
  }
  return null
}

// שרשרת מקורות: Pexels קודם (אם יש מפתח), אחרת/אחריו Pixabay
async function searchVideo(query) {
  if (PEXELS_KEY) {
    const l = await searchPexels(query)
    if (l) return l
  }
  if (PIXABAY_KEY) {
    const l = await searchPixabay(query)
    if (l) return l
  }
  return null
}

async function download(url, dest) {
  const res = await fetch(url)
  if (!res.ok) return false
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(dest, buf)
  return true
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function main() {
  if (!existsSync(OUT_DIR)) await mkdir(OUT_DIR, { recursive: true })
  const map = {}
  const ids = Object.keys(QUERIES)
  let ok = 0

  for (const id of ids) {
    if (SKIP.has(id)) {
      console.log(`– ${id} — מדולג (אנימציה)`)
      continue
    }
    const dest = path.join(OUT_DIR, `${id}.mp4`)
    try {
      let link = PINNED[id] || (await searchVideo(QUERIES[id]))
      if (!link) link = await searchVideo(FALLBACK_QUERY)
      if (!link) {
        console.log(`✗ ${id} — לא נמצא קליפ`)
        continue
      }
      const done = await download(link, dest)
      if (done) {
        map[id] = `/exercises/${id}.mp4`
        ok++
        console.log(`✓ ${id}`)
      } else {
        console.log(`✗ ${id} — הורדה נכשלה`)
      }
    } catch (e) {
      if (e.message === 'rate-limit') {
        console.log('⏳ הגעת למגבלת קצב של Pexels — ממתין 60 שניות…')
        await sleep(60000)
      } else {
        console.log(`✗ ${id} — ${e.message}`)
      }
    }
    await sleep(400) // עדינות מול ה-API
  }

  const body =
    '// קובץ נוצר אוטומטית ע"י scripts/fetch-videos.mjs — אל תערוך ידנית.\n' +
    '// ממפה id של תרגיל לקובץ וידאו מקומי ב-public/exercises/.\n' +
    'export const EXERCISE_VIDEOS: Record<string, string> = ' +
    JSON.stringify(map, null, 2) +
    '\n'
  await writeFile(MAP_FILE, body)

  console.log(`\nסיום: ${ok}/${ids.length} קליפים הורדו. שאר התרגילים יציגו אנימציה.`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
