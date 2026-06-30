// צלילי טיימר (Web Audio) + ספירה קולית בעברית (Web Speech API)

let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext || (window as any).webkitAudioContext
    if (Ctor) ctx = new Ctor()
  }
  return ctx
}

/** יש להפעיל בתוך מחווה של המשתמש (לחיצה) כדי לפתוח את ה-AudioContext */
export function unlockAudio() {
  const c = getCtx()
  if (c && c.state === 'suspended') c.resume().catch(() => {})
}

function beep(freq: number, durationMs: number, volume = 0.2) {
  const c = getCtx()
  if (!c) return
  const osc = c.createOscillator()
  const gain = c.createGain()
  osc.frequency.value = freq
  osc.type = 'sine'
  gain.gain.setValueAtTime(volume, c.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + durationMs / 1000)
  osc.connect(gain).connect(c.destination)
  osc.start()
  osc.stop(c.currentTime + durationMs / 1000)
}

/** ביפ קצר לספירה לאחור (3-2-1) */
export function tickBeep() {
  beep(660, 120)
}

/** ביפ ארוך/גבוה לסיום שלב */
export function goBeep() {
  beep(990, 280, 0.25)
}

export function finishBeep() {
  beep(880, 180)
  setTimeout(() => beep(1175, 320), 160)
}

// --- ספירה קולית ---

let cachedVoice: SpeechSynthesisVoice | null = null

function pickVoice(lang: 'he' | 'en'): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null
  const voices = window.speechSynthesis.getVoices()
  const prefix = lang === 'he' ? 'he' : 'en'
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ?? voices[0] ?? null
}

export function speak(text: string, lang: 'he' | 'en' = 'he') {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const u = new SpeechSynthesisUtterance(text)
  if (!cachedVoice || !cachedVoice.lang.toLowerCase().startsWith(lang)) {
    cachedVoice = pickVoice(lang)
  }
  if (cachedVoice) u.voice = cachedVoice
  u.lang = lang === 'he' ? 'he-IL' : 'en-US'
  u.rate = 1.05
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(u)
}

const HE_NUM: Record<number, string> = {
  1: 'אחת', 2: 'שתיים', 3: 'שלוש', 4: 'ארבע', 5: 'חמש',
  6: 'שש', 7: 'שבע', 8: 'שמונה', 9: 'תשע', 10: 'עשר',
}

export function speakNumber(n: number, lang: 'he' | 'en' = 'he') {
  if (lang === 'he') speak(HE_NUM[n] ?? String(n), 'he')
  else speak(String(n), 'en')
}

// טעינת קולות מראש (chromium טוען אסינכרונית)
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null
  }
}
