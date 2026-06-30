# Plum Sunset — שינויי עיצוב להחלה (אתגר החודש)

> handoff ל-Claude Code. עיצוב/UI בלבד — **אל תיגע בלוגיקה**: `src/store/`, `src/data/`, `src/lib/`, `src/types/`.
> שמור RTL + mobile (`max-w-md`). בסוף הרץ `npm run build` (הפרויקט עם `strict`+`noUnusedLocals`).

## מה זה
החלת ערכת "Plum Sunset" (רקע שזיף עמוק + אקסנט גרדיינט אש זהב→ורוד) שכבר עוצבה והוטמעה. כל הפיצ'רים הקיימים (נגן אימון, תגים, גרף משקל, וידאו+fallback) נשמרים — שונה רק className/סגנון. החלף כל אחד מ-14 הקבצים בתוכן הסופי למטה.

## קבצים ששונו
- `tailwind.config.js`
- `src/index.css`
- `index.html`
- `src/components/ProgressRing.tsx`
- `src/components/BottomNav.tsx`
- `src/components/ExerciseAnimation.tsx`
- `src/components/WeightChart.tsx`
- `src/screens/Home.tsx`
- `src/screens/Onboarding.tsx`
- `src/screens/DayPreview.tsx`
- `src/screens/Progress.tsx`
- `src/screens/Library.tsx`
- `src/screens/Settings.tsx`
- `src/screens/Workout.tsx`

> הערה: `src/store`, `src/data`, `src/lib`, `src/types`, `ExerciseDemo.tsx`, `ProgressPhotos.tsx` — **לא** שונו (יורשים את הפלטה דרך הטוקנים).

---

## `tailwind.config.js`

~~~~js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // אקסנט אש "Plum Sunset" — זהב → אש → ורוד
        brand: {
          DEFAULT: '#ff6a2e',
          dark: '#e2521f',
          light: '#ff8a4d',
        },
        flame: {
          DEFAULT: '#ff6a2e',
          gold: '#ffc24d',
          pink: '#ff5a8a',
        },
        // רקע שזיף עמוק (מוגדר גם כ-ink לתאימות לאחור)
        plum: {
          950: '#160d1d',
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
          600: '#4d2f54',
        },
        ink: {
          900: '#1c1226',
          800: '#241528',
          700: '#3a2240',
        },
        // אפורים "מחוממים" כדי שטקסט עמום ישב יפה על שזיף
        slate: {
          100: '#f7eef4',
          200: '#e7dced',
          300: '#cdbcd2',
          400: '#a594ad',
          500: '#86768e',
          600: '#6b5d72',
        },
      },
      fontFamily: {
        sans: ['Heebo', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'float-in': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'pulse-ring': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(255,90,138,.5), 0 0 18px rgba(255,90,138,.4)' },
          '50%': { boxShadow: '0 0 0 5px rgba(255,90,138,0), 0 0 28px rgba(255,90,138,.65)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.25s ease-out',
        'float-in': 'float-in 0.4s ease-out both',
        'pulse-ring': 'pulse-ring 2.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

~~~~

## `src/index.css`

~~~~css
@import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: dark;
}

html,
body,
#root {
  height: 100%;
}

body {
  margin: 0;
  background: #1c1226;
  color: #f7eef4;
  font-family: 'Heebo', system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior-y: none;
}

/* רקע שזיף עם זוהר אש עדין בראש המסך */
#root {
  background:
    radial-gradient(120% 60% at 50% -10%, #2a1830 0%, transparent 55%),
    #1c1226;
}

/* אזור בטוח לטלפונים עם notch */
.safe-top {
  padding-top: env(safe-area-inset-top);
}
.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

@layer components {
  .btn {
    @apply inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold transition active:scale-95;
  }
  .btn-primary {
    @apply btn text-[#2a0a1a];
    background-image: linear-gradient(135deg, #ffc24d, #ff5a8a);
    box-shadow: 0 12px 28px -12px rgba(255, 90, 138, 0.6);
  }
  .btn-primary:hover {
    filter: brightness(1.05);
  }
  .btn-primary:disabled {
    @apply opacity-40;
    box-shadow: none;
  }
  .btn-ghost {
    @apply btn bg-ink-800 text-slate-100 hover:bg-ink-700;
  }
  .card {
    @apply rounded-3xl bg-ink-800 p-5;
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 0 18px 40px -24px rgba(0, 0, 0, 0.7);
  }
}

/* טקסט בגרדיינט אש — לכותרות מודגשות */
.flame-text {
  background-image: linear-gradient(135deg, #ffc24d, #ff5a8a);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

~~~~

## `index.html`

~~~~html
<!doctype html>
<html lang="he" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#1c1226" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <title>אתגר החודש</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

~~~~

## `src/components/ProgressRing.tsx`

~~~~tsx
interface Props {
  percent: number
  size?: number
  stroke?: number
  children?: React.ReactNode
}

export default function ProgressRing({ percent, size = 120, stroke = 10, children }: Props) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const offset = c - (Math.min(100, Math.max(0, percent)) / 100) * c
  const gid = `ringGrad-${size}-${stroke}`
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffc24d" />
            <stop offset="55%" stopColor="#ff7a3d" />
            <stop offset="100%" stopColor="#ff5a8a" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#3a2240" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#${gid})`}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  )
}

~~~~

## `src/components/BottomNav.tsx`

~~~~tsx
import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'אתגר', icon: '🏠' },
  { to: '/progress', label: 'התקדמות', icon: '📈' },
  { to: '/library', label: 'תרגילים', icon: '📚' },
  { to: '/settings', label: 'הגדרות', icon: '⚙️' },
]

export default function BottomNav() {
  return (
    <nav className="safe-bottom border-t border-white/5 bg-ink-900/90 backdrop-blur-xl">
      <div className="flex items-stretch justify-around">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-xs font-semibold transition ${
                isActive ? 'text-flame-pink' : 'text-slate-500'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span
                    className="absolute top-0 h-0.5 w-9 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #ffc24d, #ff5a8a)' }}
                  />
                )}
                <span className="text-xl leading-none">{t.icon}</span>
                <span>{t.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

~~~~

## `src/components/ExerciseAnimation.tsx`

~~~~tsx
// אנימציות תרגיל מבוססות SVG — דמות אתלט מונפשת עם מפרקים שמתכופפים.
// offline לחלוטין, חלק מהאפליקציה. כל תרגיל ממופה ל"תבנית תנועה".

type Layout = 'squat' | 'march' | 'front' | 'plank' | 'supine' | 'floorHold'

interface Pattern {
  layout: Layout
  anim: string
}

const PATTERNS: Record<string, Pattern> = {
  // עמידה עם כיפוף ברכיים
  squats: { layout: 'squat', anim: 'squat' },
  'jump-squats': { layout: 'squat', anim: 'jumpsquat' },
  'wall-sit': { layout: 'squat', anim: 'wallsit' },
  lunges: { layout: 'squat', anim: 'lunge' },
  'jumping-lunges': { layout: 'squat', anim: 'lunge' },
  'side-lunges': { layout: 'squat', anim: 'lunge' },
  burpees: { layout: 'squat', anim: 'jumpsquat' },

  // עמידה — סיבוב מהירך
  'calf-raises': { layout: 'march', anim: 'calf' },
  'high-knees': { layout: 'march', anim: 'highknees' },
  'march-in-place': { layout: 'march', anim: 'march' },
  'quad-stretch': { layout: 'march', anim: 'sway' },
  'hamstring-stretch': { layout: 'march', anim: 'fold' },

  // חזית
  'jumping-jacks': { layout: 'front', anim: 'jack' },
  'skater-jumps': { layout: 'front', anim: 'skater' },
  'arm-circles': { layout: 'front', anim: 'armcircles' },
  'hip-circles': { layout: 'front', anim: 'sway' },

  // פלאנק / שכיבת סמיכה
  'push-ups': { layout: 'plank', anim: 'pushup' },
  'knee-push-ups': { layout: 'plank', anim: 'pushup' },
  'incline-push-ups': { layout: 'plank', anim: 'pushup' },
  'diamond-push-ups': { layout: 'plank', anim: 'pushup' },
  'pike-push-ups': { layout: 'plank', anim: 'pushup' },
  'tricep-dips': { layout: 'plank', anim: 'pushup' },
  plank: { layout: 'plank', anim: 'hold' },
  'side-plank': { layout: 'plank', anim: 'hold' },
  'mountain-climbers': { layout: 'plank', anim: 'climber' },

  // שכיבה על הגב
  crunches: { layout: 'supine', anim: 'crunch' },
  'bicycle-crunches': { layout: 'supine', anim: 'crunch' },
  'russian-twists': { layout: 'supine', anim: 'crunch' },
  'dead-bug': { layout: 'supine', anim: 'legraise' },
  'leg-raises': { layout: 'supine', anim: 'legraise' },
  'flutter-kicks': { layout: 'supine', anim: 'legraise' },
  'v-ups': { layout: 'supine', anim: 'vup' },
  'glute-bridge': { layout: 'supine', anim: 'bridge' },

  // שחרור / רצפה
  superman: { layout: 'floorHold', anim: 'lift' },
  'cobra-stretch': { layout: 'floorHold', anim: 'lift' },
  'child-pose': { layout: 'floorHold', anim: 'breathe' },
  'cat-cow': { layout: 'floorHold', anim: 'catcow' },
}

const FALLBACK: Pattern = { layout: 'march', anim: 'sway' }

const C = '#ff7a3d' // אש ראשי
const D = '#c2456e' // ורוד-אש כהה (גפה אחורית)

// דמות עמידה מלאה עם רגליים דו-מקטעיות (ירך+שוק) וברכיים
function StandFigure() {
  return (
    <>
      {/* רגל אחורית (כהה) */}
      <g className="legB">
        <line x1="98" y1="108" x2="94" y2="143" stroke={D} strokeWidth="13" />
        <g className="shinB">
          <line x1="94" y1="143" x2="94" y2="176" stroke={D} strokeWidth="12" />
          <line x1="94" y1="176" x2="106" y2="176" stroke={D} strokeWidth="9" />
        </g>
      </g>
      {/* זרוע אחורית */}
      <line className="armB" x1="100" y1="66" x2="100" y2="108" stroke={D} strokeWidth="11" />

      {/* פלג גוף + ראש */}
      <g className="torso">
        <line x1="100" y1="110" x2="100" y2="64" stroke={C} strokeWidth="19" />
        <line x1="100" y1="60" x2="100" y2="52" stroke={C} strokeWidth="9" />
        <circle cx="100" cy="42" r="13" fill={C} stroke="none" />
      </g>

      {/* רגל קדמית */}
      <g className="legF">
        <line x1="102" y1="108" x2="106" y2="143" stroke={C} strokeWidth="14" />
        <g className="shinF">
          <line x1="106" y1="143" x2="106" y2="176" stroke={C} strokeWidth="13" />
          <line x1="106" y1="176" x2="118" y2="176" stroke={C} strokeWidth="10" />
        </g>
      </g>
      {/* זרוע קדמית */}
      <line className="armF" x1="100" y1="66" x2="100" y2="110" stroke={C} strokeWidth="12" />
    </>
  )
}

function Front() {
  return (
    <>
      <g className="armL">
        <line x1="100" y1="70" x2="78" y2="96" stroke={C} strokeWidth="11" />
        <line x1="78" y1="96" x2="68" y2="116" stroke={C} strokeWidth="10" />
      </g>
      <g className="armR">
        <line x1="100" y1="70" x2="122" y2="96" stroke={C} strokeWidth="11" />
        <line x1="122" y1="96" x2="132" y2="116" stroke={C} strokeWidth="10" />
      </g>
      <g className="legL">
        <line x1="100" y1="116" x2="88" y2="148" stroke={C} strokeWidth="13" />
        <line x1="88" y1="148" x2="84" y2="178" stroke={C} strokeWidth="12" />
      </g>
      <g className="legR">
        <line x1="100" y1="116" x2="112" y2="148" stroke={C} strokeWidth="13" />
        <line x1="112" y1="148" x2="116" y2="178" stroke={C} strokeWidth="12" />
      </g>
      <line x1="100" y1="70" x2="100" y2="118" stroke={C} strokeWidth="19" />
      <line x1="100" y1="66" x2="100" y2="58" stroke={C} strokeWidth="9" />
      <circle className="head" cx="100" cy="48" r="13" fill={C} stroke="none" />
    </>
  )
}

function Plank() {
  return (
    <>
      <g className="legP">
        <line x1="58" y1="148" x2="44" y2="166" stroke={D} strokeWidth="13" />
        <line x1="44" y1="166" x2="34" y2="172" stroke={D} strokeWidth="9" />
      </g>
      <line className="torsoP" x1="58" y1="148" x2="130" y2="118" stroke={C} strokeWidth="19" />
      <line x1="134" y1="117" x2="141" y2="112" stroke={C} strokeWidth="9" />
      <circle className="head" cx="149" cy="108" r="12" fill={C} stroke="none" />
      <g className="armPg">
        <line x1="130" y1="118" x2="132" y2="146" stroke={C} strokeWidth="11" />
        <line x1="132" y1="146" x2="132" y2="172" stroke={C} strokeWidth="10" />
      </g>
      <g className="kneeLeg">
        <line x1="58" y1="148" x2="92" y2="150" stroke={C} strokeWidth="13" />
      </g>
    </>
  )
}

function Supine() {
  return (
    <>
      <g className="legsG">
        <polyline points="96,150 70,116 48,150" stroke={C} strokeWidth="13" strokeLinejoin="round" />
        <line x1="48" y1="150" x2="40" y2="150" stroke={C} strokeWidth="9" />
      </g>
      <g className="torsoG">
        <line x1="96" y1="150" x2="138" y2="147" stroke={C} strokeWidth="18" />
        <line x1="142" y1="147" x2="148" y2="146" stroke={C} strokeWidth="9" />
        <circle cx="156" cy="144" r="11" fill={C} stroke="none" />
      </g>
    </>
  )
}

function FloorHold() {
  return (
    <g className="floorG">
      <polyline points="100,150 64,150 50,140" stroke={D} strokeWidth="12" strokeLinejoin="round" fill="none" />
      <line className="torso2" x1="100" y1="150" x2="142" y2="143" stroke={C} strokeWidth="17" />
      <line x1="146" y1="143" x2="152" y2="141" stroke={C} strokeWidth="9" />
      <circle cx="160" cy="139" r="10" fill={C} stroke="none" />
    </g>
  )
}

export default function ExerciseAnimation({ exerciseId }: { exerciseId: string }) {
  const pattern = PATTERNS[exerciseId] ?? FALLBACK
  const groundY = pattern.layout === 'squat' || pattern.layout === 'march' || pattern.layout === 'front' ? 178 : 172

  let figure: React.ReactNode = <StandFigure />
  if (pattern.layout === 'front') figure = <Front />
  else if (pattern.layout === 'plank') figure = <Plank />
  else if (pattern.layout === 'supine') figure = <Supine />
  else if (pattern.layout === 'floorHold') figure = <FloorHold />

  return (
    <svg viewBox="0 0 200 200" className="exfig h-full w-full" data-anim={pattern.anim}>
      <style>{CSS}</style>
      <line x1="18" y1={groundY} x2="182" y2={groundY} stroke="#3a2240" strokeWidth="3" strokeLinecap="round" />
      <g className="fig" strokeLinecap="round" fill="none">
        {figure}
      </g>
    </svg>
  )
}

const CSS = `
.exfig { color: #ff7a3d; }
.exfig .legF, .exfig .legB, .exfig .shinF, .exfig .shinB, .exfig .torso,
.exfig .armF, .exfig .armB, .exfig .legL, .exfig .legR, .exfig .armL, .exfig .armR,
.exfig .torsoG, .exfig .legsG, .exfig .legP, .exfig .torsoP, .exfig .armPg,
.exfig .kneeLeg, .exfig .floorG, .exfig .fig {
  transform-box: view-box;
}

/* ===== עמידה — כיפוף ברכיים (סקוואט/לאנג'/וול-סיט) ===== */
.exfig[data-anim="squat"] .fig { transform-origin: 100px 176px; animation: sq-fig 2s ease-in-out infinite; }
.exfig[data-anim="squat"] .legF, .exfig[data-anim="squat"] .legB { transform-origin: 100px 108px; animation: sq-thigh 2s ease-in-out infinite; }
.exfig[data-anim="squat"] .shinF, .exfig[data-anim="squat"] .shinB { transform-origin: 100px 143px; animation: sq-shin 2s ease-in-out infinite; }
.exfig[data-anim="squat"] .torso { transform-origin: 100px 108px; animation: sq-torso 2s ease-in-out infinite; }
.exfig[data-anim="squat"] .armF, .exfig[data-anim="squat"] .armB { transform-origin: 100px 66px; animation: sq-arm 2s ease-in-out infinite; }
@keyframes sq-fig { 0%,100% { transform: translateY(0); } 50% { transform: translateY(20px); } }
@keyframes sq-thigh { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(34deg); } }
@keyframes sq-shin { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-40deg); } }
@keyframes sq-torso { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(16deg); } }
@keyframes sq-arm { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-78deg); } }

/* וול-סיט — אחזקה בתנוחת ישיבה */
.exfig[data-anim="wallsit"] .fig { transform: translateY(20px); }
.exfig[data-anim="wallsit"] .legF, .exfig[data-anim="wallsit"] .legB { transform-origin: 100px 108px; transform: rotate(34deg); }
.exfig[data-anim="wallsit"] .shinF, .exfig[data-anim="wallsit"] .shinB { transform-origin: 100px 143px; transform: rotate(-40deg); }
.exfig[data-anim="wallsit"] .torso { transform-origin: 100px 108px; animation: ws-breathe 3s ease-in-out infinite; }
@keyframes ws-breathe { 0%,100% { transform: rotate(8deg); } 50% { transform: rotate(11deg); } }

/* לאנג' — רגל קדמית מתכופפת, אחורית נמתחת */
.exfig[data-anim="lunge"] .fig { animation: ln-fig 2.4s ease-in-out infinite; }
.exfig[data-anim="lunge"] .legF { transform-origin: 100px 108px; animation: ln-front 2.4s ease-in-out infinite; }
.exfig[data-anim="lunge"] .shinF { transform-origin: 100px 143px; animation: ln-frontShin 2.4s ease-in-out infinite; }
.exfig[data-anim="lunge"] .legB { transform-origin: 100px 108px; animation: ln-back 2.4s ease-in-out infinite; }
@keyframes ln-fig { 0%,100% { transform: translateY(0); } 50% { transform: translateY(16px); } }
@keyframes ln-front { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-26deg); } }
@keyframes ln-frontShin { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(34deg); } }
@keyframes ln-back { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(34deg); } }

/* ג'אמפ-סקוואט / ברפי — כיפוף ואז קפיצה */
.exfig[data-anim="jumpsquat"] .fig { transform-origin: 100px 176px; animation: jsq-fig 1.9s ease-in-out infinite; }
.exfig[data-anim="jumpsquat"] .legF, .exfig[data-anim="jumpsquat"] .legB { transform-origin: 100px 108px; animation: jsq-thigh 1.9s ease-in-out infinite; }
.exfig[data-anim="jumpsquat"] .shinF, .exfig[data-anim="jumpsquat"] .shinB { transform-origin: 100px 143px; animation: jsq-shin 1.9s ease-in-out infinite; }
@keyframes jsq-fig { 0%,72%,100% { transform: translateY(0); } 30% { transform: translateY(18px); } 52% { transform: translateY(-26px); } }
@keyframes jsq-thigh { 0%,72%,100% { transform: rotate(0deg); } 30% { transform: rotate(32deg); } 52% { transform: rotate(-6deg); } }
@keyframes jsq-shin { 0%,72%,100% { transform: rotate(0deg); } 30% { transform: rotate(-38deg); } }

/* ===== עמידה — סיבוב מהירך ===== */
.exfig[data-anim="highknees"] .legF { transform-origin: 100px 108px; animation: hk 0.9s ease-in-out infinite; }
.exfig[data-anim="highknees"] .legB { transform-origin: 100px 108px; animation: hk 0.9s ease-in-out infinite 0.45s; }
.exfig[data-anim="highknees"] .fig { animation: bob 0.9s ease-in-out infinite; }
.exfig[data-anim="march"] .legF { transform-origin: 100px 108px; animation: hk 1.6s ease-in-out infinite; }
.exfig[data-anim="march"] .legB { transform-origin: 100px 108px; animation: hk 1.6s ease-in-out infinite 0.8s; }
@keyframes hk { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(52deg); } }
@keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }

.exfig[data-anim="calf"] .fig { animation: calf 1.4s ease-in-out infinite; }
@keyframes calf { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }

.exfig[data-anim="sway"] .fig { transform-origin: 100px 178px; animation: sway 3s ease-in-out infinite; }
@keyframes sway { 0%,100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }

.exfig[data-anim="fold"] .torso { transform-origin: 100px 108px; animation: fold 3s ease-in-out infinite; }
@keyframes fold { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(50deg); } }

/* ===== חזית ===== */
.exfig[data-anim="jack"] .fig { transform-origin: 100px 178px; animation: bobjump 0.9s ease-in-out infinite; }
.exfig[data-anim="jack"] .armL { transform-origin: 100px 70px; animation: jackArmL 0.9s ease-in-out infinite; }
.exfig[data-anim="jack"] .armR { transform-origin: 100px 70px; animation: jackArmR 0.9s ease-in-out infinite; }
.exfig[data-anim="jack"] .legL { transform-origin: 100px 116px; animation: jackLegL 0.9s ease-in-out infinite; }
.exfig[data-anim="jack"] .legR { transform-origin: 100px 116px; animation: jackLegR 0.9s ease-in-out infinite; }
@keyframes bobjump { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes jackArmL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(140deg); } }
@keyframes jackArmR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-140deg); } }
@keyframes jackLegL { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(22deg); } }
@keyframes jackLegR { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-22deg); } }

.exfig[data-anim="skater"] .fig { transform-origin: 100px 178px; animation: skater 1s ease-in-out infinite; }
@keyframes skater { 0%,100% { transform: translateX(-14px) rotate(-4deg); } 50% { transform: translateX(14px) rotate(4deg); } }

.exfig[data-anim="armcircles"] .armL { transform-origin: 100px 70px; animation: spin 2s linear infinite; }
.exfig[data-anim="armcircles"] .armR { transform-origin: 100px 70px; animation: spinR 2s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes spinR { to { transform: rotate(-360deg); } }

/* ===== פלאנק / שכיבת סמיכה ===== */
.exfig[data-anim="pushup"] .fig { transform-origin: 34px 172px; animation: pushup 1.8s ease-in-out infinite; }
@keyframes pushup { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(7deg); } }
.exfig[data-anim="pushup"] .kneeLeg, .exfig[data-anim="hold"] .kneeLeg, .exfig[data-anim="climber"] .kneeLeg { display: none; }

.exfig[data-anim="hold"] .fig { animation: breathe 3.5s ease-in-out infinite; }
@keyframes breathe { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }

.exfig[data-anim="climber"] .kneeLeg { transform-origin: 58px 148px; animation: climber 0.7s ease-in-out infinite; }
@keyframes climber { 0%,100% { transform: rotate(0deg) translateX(0); } 50% { transform: rotate(-26deg) translateX(38px); } }

/* ===== שכיבה על הגב ===== */
.exfig[data-anim="crunch"] .torsoG { transform-origin: 96px 150px; animation: crunch 1.8s ease-in-out infinite; }
@keyframes crunch { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-36deg); } }

.exfig[data-anim="legraise"] .legsG { transform-origin: 96px 150px; animation: legraise 1.8s ease-in-out infinite; }
@keyframes legraise { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(54deg); } }

.exfig[data-anim="vup"] .legsG { transform-origin: 96px 150px; animation: legraise 2s ease-in-out infinite; }
.exfig[data-anim="vup"] .torsoG { transform-origin: 96px 150px; animation: crunch 2s ease-in-out infinite; }

.exfig[data-anim="bridge"] .fig { animation: bridge 2s ease-in-out infinite; }
@keyframes bridge { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }

/* ===== שחרור רצפה ===== */
.exfig[data-anim="lift"] .floorG { transform-origin: 100px 150px; animation: sway 3s ease-in-out infinite; }
.exfig[data-anim="breathe"] .floorG { animation: breathe 3.5s ease-in-out infinite; }
.exfig[data-anim="catcow"] .floorG { transform-origin: 100px 150px; animation: catcow 3s ease-in-out infinite; }
@keyframes catcow { 0%,100% { transform: translateY(0) rotate(0); } 50% { transform: translateY(-8px) rotate(-3deg); } }

@media (prefers-reduced-motion: reduce) {
  .exfig * { animation: none !important; }
}
`

~~~~

## `src/components/WeightChart.tsx`

~~~~tsx
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { WeightEntry } from '@/types'

export default function WeightChart({ weights }: { weights: WeightEntry[] }) {
  if (weights.length < 2) {
    return (
      <p className="py-6 text-center text-sm text-slate-500">
        הוסף עוד מדידת משקל כדי לראות גרף מגמה 📈
      </p>
    )
  }
  const data = weights.map((w) => ({
    label: w.date.slice(5).replace('-', '/'), // mm/dd
    kg: w.kg,
  }))
  const kgs = weights.map((w) => w.kg)
  const min = Math.floor(Math.min(...kgs) - 1)
  const max = Math.ceil(Math.max(...kgs) + 1)

  return (
    <div className="h-44 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="weightGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffc24d" />
              <stop offset="100%" stopColor="#ff5a8a" />
            </linearGradient>
          </defs>
          <XAxis dataKey="label" tick={{ fill: '#a594ad', fontSize: 11 }} tickLine={false} axisLine={false} />
          <YAxis domain={[min, max]} tick={{ fill: '#a594ad', fontSize: 11 }} tickLine={false} axisLine={false} width={36} />
          <Tooltip
            contentStyle={{ background: '#241528', border: '1px solid rgba(255,255,255,.08)', borderRadius: 12, color: '#f7eef4' }}
            labelStyle={{ color: '#a594ad' }}
            formatter={(v: number) => [`${v} ק"ג`, '']}
          />
          <Line type="monotone" dataKey="kg" stroke="url(#weightGrad)" strokeWidth={3} dot={{ r: 3, fill: '#ff7a3d' }} activeDot={{ r: 5, fill: '#ff5a8a' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

~~~~

## `src/screens/Home.tsx`

~~~~tsx
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import { PROGRAM } from '@/data/program'
import {
  computeStats,
  currentDay,
  getDayStatus,
  didWorkoutToday,
  type DayStatus,
} from '@/lib/progress'
import ProgressRing from '@/components/ProgressRing'

const RING_DONE = 'conic-gradient(from -90deg, #ffc24d, #ff5a8a)'
const RING_CURRENT = 'conic-gradient(from -90deg, #ffd24d, #ff7a3d 18%, #ff5a8a)'

const WEEKS: { n: number; theme: string; sub: string }[] = [
  { n: 1, theme: 'יסודות', sub: 'בניית הרגל' },
  { n: 2, theme: 'בנייה', sub: 'עומס עולה' },
  { n: 3, theme: 'אתגר', sub: 'וריאציות קשות' },
  { n: 4, theme: 'שיא', sub: 'הקו האחרון' },
]

function DayRing({
  day,
  status,
  onClick,
}: {
  day: number
  status: DayStatus
  onClick: () => void
}) {
  if (status === 'completed') {
    return (
      <button
        onClick={onClick}
        aria-label={`יום ${day} — הושלם`}
        className="aspect-square w-full rounded-full p-[2.5px] transition active:scale-90"
        style={{ background: RING_DONE }}
      >
        <span className="flex h-full w-full items-center justify-center rounded-full bg-ink-800 text-sm font-extrabold text-flame-pink">
          ✓
        </span>
      </button>
    )
  }
  if (status === 'unlocked') {
    return (
      <button
        onClick={onClick}
        aria-label={`יום ${day} — פתוח`}
        className="aspect-square w-full animate-pulse-ring rounded-full p-[2.5px] transition active:scale-90"
        style={{ background: RING_CURRENT }}
      >
        <span
          className="flex h-full w-full items-center justify-center rounded-full text-base font-black text-[#ffe0ec]"
          style={{ background: '#3a2240' }}
        >
          {day}
        </span>
      </button>
    )
  }
  return (
    <button
      disabled
      aria-label={`יום ${day} — נעול`}
      className="flex aspect-square w-full items-center justify-center rounded-full border-2 border-dashed border-white/10 text-xs font-bold text-slate-600"
    >
      {day}
    </button>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const progress = useStore((s) => s.progress)
  const settings = useStore((s) => s.settings)
  const profile = useStore((s) => s.profile)

  const stats = computeStats(progress)
  const today = currentDay(progress)
  const lockedToday = didWorkoutToday(progress) && settings.unlockMode === 'calendar'

  return (
    <div className="safe-top px-5 pb-8">
      {/* כותרת */}
      <header className="flex items-center justify-between py-5">
        <div>
          <p className="text-sm text-slate-400">היי{profile?.name ? ` ${profile.name}` : ''} 👋</p>
          <h1 className="text-2xl font-black tracking-tight">אתגר החודש</h1>
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-flame-pink/25 bg-flame-pink/10 px-3.5 py-2">
          <span className="text-lg">🔥</span>
          <div className="text-center leading-none">
            <div className="text-lg font-black text-flame-pink">{stats.streak}</div>
            <div className="text-[10px] text-slate-400">רצף</div>
          </div>
        </div>
      </header>

      {/* כרטיס התקדמות + CTA */}
      <section className="card mb-8 flex flex-col items-center gap-5 bg-gradient-to-b from-plum-700/40 to-ink-800">
        <ProgressRing percent={stats.percent} size={168} stroke={12}>
          <div className="text-[42px] font-black leading-none">
            {stats.percent}
            <span className="text-xl">%</span>
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {stats.completedCount} / {stats.totalDays} ימים
          </div>
        </ProgressRing>

        {lockedToday ? (
          <div className="w-full rounded-2xl bg-plum-700/60 px-4 py-4 text-center text-sm font-semibold text-slate-200">
            כל הכבוד! התאמנת היום 🎉
            <br />
            <span className="text-slate-400">חזור מחר ליום הבא</span>
          </div>
        ) : (
          <div className="w-full">
            <button
              className="btn-primary w-full text-lg"
              onClick={() => navigate(`/day/${today}`)}
            >
              {stats.completedCount === 0 ? 'התחל את האתגר' : `המשך · יום ${today}`} ←
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              {stats.totalMinutes} דקות אימון · ~15 דק' היום
            </p>
          </div>
        )}
      </section>

      {/* מפת האתגר — לפי שבועות */}
      {WEEKS.map((week) => {
        const days = PROGRAM.filter((d) => Math.ceil(d.day / 7) === week.n)
        if (!days.length) return null
        const statuses = days.map((d) => getDayStatus(d.day, progress, settings))
        const doneCount = statuses.filter((s) => s === 'completed').length
        const allDone = doneCount === days.length
        const hasCurrent = statuses.includes('unlocked')
        const fullyLocked = !allDone && !hasCurrent && doneCount === 0

        return (
          <section key={week.n} className={`mb-7 ${fullyLocked ? 'opacity-55' : ''}`}>
            <div className="mb-3 flex items-end justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-xs font-black text-flame-gold">שבוע {week.n}</span>
                <span className="text-lg font-extrabold">{week.theme}</span>
                <span className="text-xs text-slate-500">· {week.sub}</span>
              </div>
              {allDone ? (
                <span className="text-xs font-bold text-emerald-400">הושלם ✓</span>
              ) : hasCurrent ? (
                <span className="text-xs font-bold text-brand-light">
                  פעיל · {doneCount}/{days.length}
                </span>
              ) : fullyLocked ? (
                <span className="text-sm">🔒</span>
              ) : (
                <span className="text-xs text-slate-500">
                  {doneCount}/{days.length}
                </span>
              )}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {days.map((d, i) => (
                <DayRing
                  key={d.day}
                  day={d.day}
                  status={statuses[i]}
                  onClick={() => navigate(`/day/${d.day}`)}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}

~~~~

## `src/screens/Onboarding.tsx`

~~~~tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '@/store/useStore'
import type { FitnessLevel, Goal } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'

const GOALS: { id: Goal; label: string; icon: string }[] = [
  { id: 'lose_weight', label: 'לרזות', icon: '🔥' },
  { id: 'stay_fit', label: 'להישאר בכושר', icon: '💪' },
  { id: 'build_strength', label: 'לבנות כוח', icon: '🏋️' },
  { id: 'tone', label: 'לחטב', icon: '✨' },
]

const LEVELS: { id: FitnessLevel; label: string; desc: string }[] = [
  { id: 'beginner', label: 'מתחיל', desc: 'חוזר לכושר / חדש לגמרי' },
  { id: 'intermediate', label: 'בינוני', desc: 'מתאמן מדי פעם' },
  { id: 'advanced', label: 'מתקדם', desc: 'מתאמן באופן קבוע' },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const completeOnboarding = useStore((s) => s.completeOnboarding)
  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [goal, setGoal] = useState<Goal | null>(null)
  const [level, setLevel] = useState<FitnessLevel | null>(null)
  const [weight, setWeight] = useState('')

  function finish() {
    completeOnboarding({
      name: name.trim() || undefined,
      goal: goal ?? 'stay_fit',
      fitnessLevel: level ?? 'beginner',
      startWeightKg: weight ? Number(weight) : undefined,
      currentWeightKg: weight ? Number(weight) : undefined,
      startDate: new Date().toISOString(),
      units: 'metric',
    })
    navigate('/', { replace: true })
  }

  return (
    <div className="safe-top flex min-h-full flex-col px-6 pb-8">
      <div className="py-7 text-center">
        <div
          className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-[26px] text-4xl shadow-[0_16px_36px_-12px_rgba(255,90,138,.55)]"
          style={{ background: FLAME }}
        >
          🏆
        </div>
        <h1 className="text-3xl font-black">אתגר החודש</h1>
        <p className="mt-1.5 text-sm text-slate-400">15 דקות ביום · ללא ציוד · תוצאות אמיתיות</p>
      </div>

      {/* פסי התקדמות */}
      <div className="mb-7 flex gap-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all ${i <= step ? '' : 'bg-ink-700'}`}
            style={i <= step ? { background: FLAME } : undefined}
          />
        ))}
      </div>

      <div className="flex-1">
        {step === 0 && (
          <div className="animate-float-in">
            <h2 className="mb-5 text-xl font-extrabold">מה המטרה שלך?</h2>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map((g) => {
                const active = goal === g.id
                return (
                  <button
                    key={g.id}
                    onClick={() => setGoal(g.id)}
                    className={`card flex flex-col items-center gap-3 py-7 transition ${
                      active ? 'ring-2 ring-flame-pink' : ''
                    }`}
                  >
                    <span
                      className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl transition"
                      style={active ? { background: FLAME } : { background: '#3a2240' }}
                    >
                      {g.icon}
                    </span>
                    <span className="font-bold">{g.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="animate-float-in">
            <h2 className="mb-5 text-xl font-extrabold">מה רמת הכושר שלך?</h2>
            <div className="space-y-3">
              {LEVELS.map((l) => {
                const active = level === l.id
                return (
                  <button
                    key={l.id}
                    onClick={() => setLevel(l.id)}
                    className={`card flex w-full items-center justify-between transition ${
                      active ? 'ring-2 ring-flame-pink' : ''
                    }`}
                  >
                    <div className="text-right">
                      <p className="text-lg font-bold">{l.label}</p>
                      <p className="text-xs text-slate-400">{l.desc}</p>
                    </div>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-black transition ${
                        active ? 'text-[#2a0a1a]' : 'text-slate-500'
                      }`}
                      style={active ? { background: FLAME } : { background: '#3a2240' }}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="animate-float-in space-y-5">
            <h2 className="text-xl font-extrabold">קצת עליך</h2>
            <div>
              <label className="mb-2 block text-sm font-bold">איך קוראים לך? (לא חובה)</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="השם שלך"
                className="w-full rounded-2xl border border-white/5 bg-ink-800 px-4 py-3.5 text-lg outline-none ring-flame-pink transition focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-bold">משקל נוכחי בק"ג (לא חובה)</label>
              <input
                value={weight}
                onChange={(e) => setWeight(e.target.value.replace(/[^\d.]/g, ''))}
                inputMode="decimal"
                placeholder="לדוגמה 75"
                className="w-full rounded-2xl border border-white/5 bg-ink-800 px-4 py-3.5 text-lg outline-none ring-flame-pink transition focus:ring-2"
              />
              <p className="mt-2 text-xs text-slate-500">נשתמש בזה כדי להראות לך התקדמות לאורך הדרך 📈</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-4">
        {step > 0 && (
          <button className="btn-ghost" onClick={() => setStep((s) => s - 1)}>
            הקודם
          </button>
        )}
        {step < 2 ? (
          <button
            className="btn-primary flex-1"
            disabled={(step === 0 && !goal) || (step === 1 && !level)}
            onClick={() => setStep((s) => s + 1)}
          >
            המשך
          </button>
        ) : (
          <button className="btn-primary flex-1" onClick={finish}>
            בואו נתחיל! 🚀
          </button>
        )}
      </div>
    </div>
  )
}

~~~~

## `src/screens/DayPreview.tsx`

~~~~tsx
import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { EXERCISE_MAP } from '@/data/exercises'
import { useStore } from '@/store/useStore'
import { getDayStatus } from '@/lib/progress'
import type { WorkoutBlock } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'
const WEEK_THEMES = ['יסודות', 'בנייה', 'אתגר', 'שיא']

function BlockRow({ block, index }: { block: WorkoutBlock; index: number }) {
  const ex = EXERCISE_MAP[block.exerciseId]
  if (!ex) return null
  const isReps = ex.type === 'reps'
  const target = isReps ? `${block.sets} × ${block.reps}` : `${block.sets} × ${block.duration} שנ'`
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-white/5 bg-ink-800 px-3.5 py-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-plum-700 text-sm font-black text-slate-300">
        {index}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-bold">{ex.name.he}</p>
        <p className="truncate text-xs text-slate-400">{ex.muscleGroups.join(' · ')}</p>
      </div>
      <div className="shrink-0 text-left">
        <div className="text-sm font-extrabold text-brand-light">{target}</div>
        <div className="text-[11px] text-slate-500">{isReps ? 'חזרות' : 'זמן'}</div>
      </div>
    </li>
  )
}

function Section({ label, blocks, startIndex }: { label: string; blocks: WorkoutBlock[]; startIndex: number }) {
  if (!blocks.length) return null
  return (
    <section className="mb-6">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-flame-gold" />
        <h2 className="text-sm font-extrabold text-slate-300">{label}</h2>
        <span className="text-xs text-slate-500">· {blocks.length}</span>
      </div>
      <ul className="space-y-2">
        {blocks.map((b, i) => (
          <BlockRow key={`${label}${i}`} block={b} index={startIndex + i + 1} />
        ))}
      </ul>
    </section>
  )
}

export default function DayPreview() {
  const { day } = useParams()
  const navigate = useNavigate()
  const dayNum = Number(day)
  const workout = getDayWorkout(dayNum)
  const progress = useStore((s) => s.progress)
  const settings = useStore((s) => s.settings)

  if (!workout) {
    return <div className="p-6 text-center text-slate-400">יום לא נמצא</div>
  }

  const status = getDayStatus(dayNum, progress, settings)
  const locked = status === 'locked'
  const completed = status === 'completed'
  const all = [...workout.warmup, ...workout.main, ...workout.cooldown]
  const weekTheme = WEEK_THEMES[Math.ceil(dayNum / 7) - 1] ?? ''
  const mainStart = workout.warmup.length
  const cooldownStart = workout.warmup.length + workout.main.length

  return (
    <div className="safe-top px-5 pb-28">
      <header className="flex items-center gap-3 py-4">
        <button
          className="btn-ghost h-10 w-10 shrink-0 !p-0 text-lg"
          onClick={() => navigate(-1)}
          aria-label="חזרה"
        >
          →
        </button>
        <div
          className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl text-[#2a0a1a] shadow-[0_10px_24px_-10px_rgba(255,90,138,.6)]"
          style={{ background: FLAME }}
        >
          <span className="text-[10px] font-bold leading-none opacity-70">יום</span>
          <span className="text-xl font-black leading-tight">{dayNum}</span>
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-xl font-black">{workout.title}</h1>
          <p className="truncate text-sm text-slate-400">
            {weekTheme && <span className="font-bold text-flame-gold">{weekTheme}</span>}
            {weekTheme && ' · '}~{workout.estimatedMinutes} דק' · {all.length} תרגילים
          </p>
        </div>
      </header>

      {completed && (
        <div className="mb-5 flex items-center gap-2 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm font-semibold text-emerald-300">
          <span>✓</span> השלמת את האימון הזה — כל הכבוד!
        </div>
      )}

      <Section label="חימום" blocks={workout.warmup} startIndex={0} />
      <Section label="אימון" blocks={workout.main} startIndex={mainStart} />
      <Section label="שחרור" blocks={workout.cooldown} startIndex={cooldownStart} />

      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md bg-gradient-to-t from-ink-900 via-ink-900/95 to-transparent p-4 pt-8">
        <button
          className="btn-primary w-full text-lg"
          disabled={locked}
          onClick={() => navigate(`/workout/${dayNum}`)}
        >
          {completed ? 'התאמן שוב' : locked ? '🔒 נעול' : 'התחל אימון ←'}
        </button>
      </div>
    </div>
  )
}

~~~~

## `src/screens/Progress.tsx`

~~~~tsx
import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { computeStats } from '@/lib/progress'
import { computeBadges } from '@/lib/achievements'
import WeightChart from '@/components/WeightChart'
import ProgressPhotos from '@/components/ProgressPhotos'
import ProgressRing from '@/components/ProgressRing'

export default function Progress() {
  const progress = useStore((s) => s.progress)
  const weights = useStore((s) => s.weights)
  const profile = useStore((s) => s.profile)
  const addWeight = useStore((s) => s.addWeight)
  const [w, setW] = useState('')

  const stats = computeStats(progress)
  const badges = computeBadges(progress, weights)
  const earned = badges.filter((b) => b.earned).length
  const latest = weights[weights.length - 1]
  const start = weights[0]
  const delta = latest && start ? +(latest.kg - start.kg).toFixed(1) : 0

  function logWeight() {
    const v = Number(w)
    if (v > 0) {
      addWeight(v)
      setW('')
    }
  }

  return (
    <div className="safe-top px-5 pb-6">
      <h1 className="py-5 text-2xl font-black">ההתקדמות שלך</h1>

      {/* כרטיס סיכום עם טבעת */}
      <section className="card mb-6 flex items-center gap-5 bg-gradient-to-b from-plum-700/40 to-ink-800">
        <ProgressRing percent={stats.percent} size={116} stroke={10}>
          <div className="text-2xl font-black leading-none">
            {stats.percent}
            <span className="text-sm">%</span>
          </div>
          <div className="text-[10px] text-slate-400">מהאתגר</div>
        </ProgressRing>
        <div className="flex-1">
          <p className="text-lg font-extrabold">
            {stats.completedCount} <span className="text-slate-400">מתוך {stats.totalDays}</span>
          </p>
          <p className="mb-3 text-xs text-slate-500">אימונים הושלמו</p>
          <div className="flex gap-2">
            <div className="flex-1 rounded-xl bg-plum-700/50 px-3 py-2 text-center">
              <div className="text-lg font-black text-flame-pink">🔥 {stats.streak}</div>
              <div className="text-[10px] text-slate-400">רצף ימים</div>
            </div>
            <div className="flex-1 rounded-xl bg-plum-700/50 px-3 py-2 text-center">
              <div className="text-lg font-black text-brand">{stats.totalMinutes}</div>
              <div className="text-[10px] text-slate-400">דקות אימון</div>
            </div>
          </div>
        </div>
      </section>

      {/* מעקב משקל */}
      <section className="card mb-6">
        <h2 className="mb-4 text-lg font-extrabold">מעקב משקל</h2>
        {profile?.startWeightKg && (
          <div className="mb-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">התחלה</div>
              <div className="text-xl font-black">{start?.kg}</div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">נוכחי</div>
              <div className="text-xl font-black">{latest?.kg}</div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
            <div className="rounded-2xl bg-plum-700/40 py-3">
              <div className="text-xs text-slate-400">שינוי</div>
              <div className={`text-xl font-black ${delta < 0 ? 'text-emerald-400' : delta > 0 ? 'text-flame-pink' : 'text-slate-200'}`}>
                {delta > 0 ? '+' : ''}
                {delta}
              </div>
              <div className="text-[10px] text-slate-500">ק"ג</div>
            </div>
          </div>
        )}
        <WeightChart weights={weights} />
        <div className="mt-3 flex gap-2">
          <input
            value={w}
            onChange={(e) => setW(e.target.value.replace(/[^\d.]/g, ''))}
            inputMode="decimal"
            placeholder='משקל היום בק"ג'
            className="flex-1 rounded-2xl border border-white/5 bg-plum-900 px-4 py-3 outline-none ring-flame-pink transition focus:ring-2"
          />
          <button className="btn-primary" onClick={logWeight}>
            שמור
          </button>
        </div>
      </section>

      {/* תגים */}
      <section className="card mb-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold">תגים</h2>
          <span className="text-sm text-slate-400">
            {earned}/{badges.length}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`flex flex-col items-center rounded-2xl p-3 text-center transition ${
                b.earned ? 'bg-flame-pink/12 ring-1 ring-flame-pink/40' : 'bg-plum-900 opacity-45'
              }`}
            >
              <span className="text-3xl">{b.earned ? b.icon : '🔒'}</span>
              <span className="mt-1 text-xs font-bold">{b.title}</span>
              <span className="mt-0.5 text-[10px] leading-tight text-slate-400">{b.desc}</span>
            </div>
          ))}
        </div>
      </section>

      <ProgressPhotos />
    </div>
  )
}

~~~~

## `src/screens/Library.tsx`

~~~~tsx
import { useState } from 'react'
import { EXERCISES } from '@/data/exercises'
import type { Exercise, ExerciseCategory } from '@/types'

const FLAME = 'linear-gradient(135deg, #ffc24d, #ff5a8a)'

const CATEGORIES: { id: ExerciseCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'הכל' },
  { id: 'core', label: 'בטן' },
  { id: 'upper', label: 'עליון' },
  { id: 'lower', label: 'תחתון' },
  { id: 'cardio', label: 'קרדיו' },
  { id: 'full', label: 'גוף מלא' },
  { id: 'mobility', label: 'גמישות' },
]

function ExerciseCard({ ex }: { ex: Exercise }) {
  const [open, setOpen] = useState(false)
  const target = ex.type === 'reps' ? `${ex.defaultReps} חזרות` : `${ex.defaultDuration} שניות`
  return (
    <div className="card !p-4">
      <button className="flex w-full items-center justify-between gap-3" onClick={() => setOpen((o) => !o)}>
        <div className="min-w-0 text-right">
          <p className="truncate font-bold">{ex.name.he}</p>
          <p className="truncate text-xs text-slate-400">{ex.muscleGroups.join(' · ')}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2.5">
          <span className="rounded-full bg-plum-700 px-2.5 py-1 text-xs font-bold text-brand-light">{target}</span>
          <span className={`text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}>▾</span>
        </div>
      </button>
      {open && (
        <div className="animate-float-in mt-4 space-y-4 border-t border-white/5 pt-4 text-sm">
          <div>
            <p className="mb-1.5 font-extrabold text-brand-light">איך לבצע נכון</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300 marker:text-flame-gold">
              {ex.formTips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1.5 font-extrabold text-amber-400">טעויות נפוצות</p>
            <ul className="list-inside list-disc space-y-1 text-slate-300 marker:text-amber-400/60">
              {ex.commonMistakes.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Library() {
  const [cat, setCat] = useState<ExerciseCategory | 'all'>('all')
  const list = cat === 'all' ? EXERCISES : EXERCISES.filter((e) => e.category === cat)

  return (
    <div className="safe-top px-5 pb-6">
      <div className="flex items-baseline justify-between py-5">
        <h1 className="text-2xl font-black">ספריית תרגילים</h1>
        <span className="text-sm text-slate-500">{list.length} תרגילים</span>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const active = cat === c.id
          return (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition active:scale-95 ${
                active ? 'text-[#2a0a1a]' : 'bg-ink-800 text-slate-300'
              }`}
              style={active ? { background: FLAME } : undefined}
            >
              {c.label}
            </button>
          )
        })}
      </div>

      <div className="space-y-3">
        {list.map((ex) => (
          <ExerciseCard key={ex.id} ex={ex} />
        ))}
      </div>
    </div>
  )
}

~~~~

## `src/screens/Settings.tsx`

~~~~tsx
import { useStore } from '@/store/useStore'

function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!on)}
      className="relative h-7 w-12 shrink-0 rounded-full transition"
      style={on ? { background: 'linear-gradient(135deg, #ffc24d, #ff5a8a)' } : { background: '#3a2240' }}
      role="switch"
      aria-checked={on}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
          on ? 'right-1' : 'right-6'
        }`}
      />
    </button>
  )
}

function Row({
  title,
  desc,
  on,
  onChange,
}: {
  title: string
  desc: string
  on: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="font-bold">{title}</p>
        <p className="text-xs text-slate-400">{desc}</p>
      </div>
      <Toggle on={on} onChange={onChange} />
    </div>
  )
}

export default function Settings() {
  const settings = useStore((s) => s.settings)
  const updateSettings = useStore((s) => s.updateSettings)
  const resetAll = useStore((s) => s.resetAll)

  function confirmReset() {
    if (confirm('לאפס את כל ההתקדמות והנתונים? פעולה זו בלתי הפיכה.')) {
      resetAll()
      location.href = '/'
    }
  }

  return (
    <div className="safe-top px-5 pb-6">
      <h1 className="py-5 text-2xl font-black">הגדרות</h1>

      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">שמע וקול</p>
      <div className="card mb-5 divide-y divide-white/5 !py-1">
        <Row
          title="ספירה קולית בעברית"
          desc="קול סופר איתך חזרות וזמן"
          on={settings.voiceCountingEnabled}
          onChange={(v) => updateSettings({ voiceCountingEnabled: v })}
        />
        <Row
          title="צלילי טיימר"
          desc="ביפים בספירה לאחור ובמעברים"
          on={settings.soundEnabled}
          onChange={(v) => updateSettings({ soundEnabled: v })}
        />
      </div>

      <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">אימון</p>
      <div className="card mb-6 !py-1">
        <Row
          title="פתיחת יום מיידית"
          desc={
            settings.unlockMode === 'calendar'
              ? 'כבוי — יום נפתח רק ביום קלנדרי חדש'
              : 'דלוק — אפשר לעשות כמה ימים ברצף'
          }
          on={settings.unlockMode === 'immediate'}
          onChange={(v) => updateSettings({ unlockMode: v ? 'immediate' : 'calendar' })}
        />
      </div>

      <button
        className="w-full rounded-2xl border border-red-400/20 bg-red-400/10 px-5 py-3.5 font-bold text-red-400 transition active:scale-95"
        onClick={confirmReset}
      >
        איפוס כל הנתונים
      </button>

      <p className="mt-6 text-center text-xs text-slate-600">אתגר החודש · גרסה 0.2.0</p>
    </div>
  )
}

~~~~

## `src/screens/Workout.tsx`

~~~~tsx
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getDayWorkout } from '@/data/program'
import { useStore } from '@/store/useStore'
import { buildSteps, countExerciseSteps } from '@/lib/playerSteps'
import ExerciseDemo from '@/components/ExerciseDemo'
import ExerciseAnimation from '@/components/ExerciseAnimation'
import ProgressRing from '@/components/ProgressRing'
import { finishBeep, goBeep, speak, speakNumber, tickBeep, unlockAudio } from '@/lib/audio'

function fmt(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Workout() {
  const { day } = useParams()
  const navigate = useNavigate()
  const dayNum = Number(day)
  const workout = getDayWorkout(dayNum)
  const settings = useStore((s) => s.settings)
  const markDayComplete = useStore((s) => s.markDayComplete)

  const steps = useMemo(() => (workout ? buildSteps(workout) : []), [workout])
  const totalExercises = useMemo(() => countExerciseSteps(steps), [steps])

  const [idx, setIdx] = useState(0)
  const [running, setRunning] = useState(true)
  const [timeLeft, setTimeLeft] = useState<number | null>(null)
  const [finished, setFinished] = useState(false)
  const [effort, setEffort] = useState<number | null>(null)
  const startRef = useRef<number>(Date.now())

  const step = steps[idx]

  // שחרור ה-AudioContext בכניסה לאימון (אחרי מחוות הניווט מהמסך הקודם)
  useEffect(() => {
    unlockAudio()
  }, [])

  const advance = useCallback(() => {
    setIdx((i) => {
      if (i >= steps.length - 1) {
        setFinished(true)
        return i
      }
      return i + 1
    })
  }, [steps.length])

  // אתחול צעד חדש: קביעת טיימר + הכרזה קולית
  useEffect(() => {
    if (!step || finished) return
    setTimeLeft(step.durationSec ?? null)
    if (!settings.voiceCountingEnabled) return
    if (step.kind === 'getready') {
      speak('מתכוננים', settings.voiceLang)
    } else if (step.kind === 'exercise' && step.exercise) {
      const target =
        step.reps != null
          ? `${step.reps} חזרות`
          : `${step.durationSec} שניות`
      speak(`${step.exercise.name.he}, ${target}`, settings.voiceLang)
    } else if (step.kind === 'rest') {
      const next = step.nextExercise ? `. הבא: ${step.nextExercise.name.he}` : ''
      speak(`מנוחה${next}`, settings.voiceLang)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, finished])

  // טיק שנייה
  useEffect(() => {
    if (finished || !running || timeLeft === null) return
    const id = setInterval(() => setTimeLeft((t) => (t === null ? null : t - 1)), 1000)
    return () => clearInterval(id)
  }, [running, finished, timeLeft === null, idx])

  // תגובה לערך הטיימר: ביפים, ספירה קולית, מעבר אוטומטי
  useEffect(() => {
    if (timeLeft === null || finished) return
    if (timeLeft <= 0) {
      if (settings.soundEnabled) goBeep()
      advance()
      return
    }
    if (timeLeft <= 3) {
      if (settings.soundEnabled) tickBeep()
      if (step?.kind === 'getready' && settings.voiceCountingEnabled) {
        speakNumber(timeLeft, settings.voiceLang)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft])

  if (!workout) return <div className="p-6 text-center text-slate-400">יום לא נמצא</div>

  // ===== מסך סיום =====
  if (finished) {
    const elapsed = Math.round((Date.now() - startRef.current) / 1000)
    function done() {
      markDayComplete(dayNum, elapsed, (effort as 1 | 2 | 3 | 4 | 5) ?? undefined)
      if (settings.soundEnabled) finishBeep()
      navigate('/', { replace: true })
    }
    return (
      <div className="safe-top flex min-h-full flex-col items-center justify-center px-6 text-center">
        <div className="mb-3 animate-pop-in text-7xl">🎉</div>
        <h1 className="mb-1 text-3xl font-extrabold">כל הכבוד!</h1>
        <p className="mb-8 text-slate-400">סיימת את {workout.title}</p>
        <div className="mb-8 grid w-full max-w-xs grid-cols-2 gap-3">
          <div className="card text-center">
            <div className="text-3xl font-extrabold text-brand">{fmt(elapsed)}</div>
            <div className="text-xs text-slate-400">זמן אימון</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-extrabold text-brand">{totalExercises}</div>
            <div className="text-xs text-slate-400">תרגילים</div>
          </div>
        </div>
        <p className="mb-2 text-sm text-slate-400">איך הרגשת?</p>
        <div className="mb-8 flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => setEffort(n)}
              className={`h-11 w-11 rounded-full text-lg transition ${
                effort === n ? 'bg-brand text-ink-900' : 'bg-ink-800'
              }`}
            >
              {['😣', '😅', '🙂', '💪', '🔥'][n - 1]}
            </button>
          ))}
        </div>
        <button className="btn-primary w-full max-w-xs text-lg" onClick={done}>
          סיום ושמירה
        </button>
      </div>
    )
  }

  if (!step) return null

  const isRest = step.kind === 'rest'
  const isGetReady = step.kind === 'getready'
  const isExercise = step.kind === 'exercise'
  const isReps = isExercise && step.reps != null
  const exNumber = steps.slice(0, idx + 1).filter((s) => s.kind === 'exercise').length

  const ringPercent =
    step.durationSec && timeLeft != null ? (timeLeft / step.durationSec) * 100 : 0

  function onPrimary() {
    unlockAudio()
    advance()
  }
  function quit() {
    if (confirm('לצאת מהאימון? ההתקדמות באימון הזה לא תישמר.')) navigate('/', { replace: true })
  }

  return (
    <div className="safe-top flex min-h-full flex-col px-5 pb-6">
      {/* כותרת + פס התקדמות */}
      <header className="flex items-center gap-3 py-3">
        <button className="text-2xl text-slate-400" onClick={quit} aria-label="יציאה">
          ✕
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink-800">
          <div
            className="h-full transition-all"
            style={{ width: `${(exNumber / totalExercises) * 100}%`, background: 'linear-gradient(90deg, #ffc24d, #ff5a8a)' }}
          />
        </div>
        <span className="text-sm text-slate-400">
          {Math.min(exNumber, totalExercises)}/{totalExercises}
        </span>
      </header>

      {/* ===== מנוחה ===== */}
      {isRest ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="mb-2 text-lg font-bold text-slate-300">מנוחה</p>
          <ProgressRing percent={ringPercent} size={170} stroke={12}>
            <div className="text-5xl font-extrabold">{timeLeft}</div>
            <div className="text-xs text-slate-400">שניות</div>
          </ProgressRing>
          {step.nextExercise && (
            <div className="mt-8 w-full max-w-xs rounded-3xl bg-ink-800 p-4">
              <p className="mb-2 text-xs text-slate-400">הבא בתור</p>
              <div className="flex items-center gap-3">
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-ink-900">
                  <ExerciseAnimation exerciseId={step.nextExercise.id} />
                </div>
                <p className="text-lg font-bold">{step.nextExercise.name.he}</p>
              </div>
            </div>
          )}
          <div className="mt-8 flex w-full max-w-xs gap-3">
            <button
              className="btn-ghost flex-1"
              onClick={() => setTimeLeft((t) => (t ?? 0) + 20)}
            >
              +20 שנ'
            </button>
            <button className="btn-primary flex-1" onClick={onPrimary}>
              דלג למנוחה ⏭
            </button>
          </div>
        </div>
      ) : (
        /* ===== הכנה / תרגיל ===== */
        <div className="flex flex-1 flex-col">
          {isGetReady ? (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <p className="mb-4 text-xl font-bold text-slate-300">מתכוננים…</p>
              <div className="text-8xl font-extrabold text-brand">{timeLeft}</div>
              {steps[1]?.exercise && (
                <p className="mt-6 text-slate-400">
                  ראשון: <span className="font-bold text-slate-200">{steps[1].exercise.name.he}</span>
                </p>
              )}
            </div>
          ) : (
            <>
              {/* הדגמה */}
              <div className="relative mt-2 aspect-square w-full overflow-hidden rounded-3xl bg-ink-800">
                <ExerciseDemo exercise={step.exercise!} />
                {(step.totalSets ?? 1) > 1 && (
                  <span className="absolute left-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-sm font-bold">
                    סט {step.setIndex}/{step.totalSets}
                  </span>
                )}
                <span className="absolute right-3 top-3 rounded-full bg-ink-900/80 px-3 py-1 text-xs text-slate-300">
                  {step.phase === 'warmup' ? 'חימום' : step.phase === 'cooldown' ? 'שחרור' : 'אימון'}
                </span>
              </div>

              {/* שם + יעד */}
              <div className="mt-5 text-center">
                <h1 className="text-2xl font-extrabold">{step.exercise!.name.he}</h1>
                {isReps ? (
                  <div className="mt-3">
                    <span className="text-6xl font-extrabold text-brand">{step.reps}</span>
                    <span className="mr-2 text-xl text-slate-400">חזרות</span>
                  </div>
                ) : (
                  <div className="mt-3 flex justify-center">
                    <ProgressRing percent={ringPercent} size={120} stroke={10}>
                      <div className="text-3xl font-extrabold">{timeLeft}</div>
                    </ProgressRing>
                  </div>
                )}
              </div>

              {/* טיפ ביצוע */}
              {step.exercise!.formTips[0] && (
                <p className="mx-auto mt-4 max-w-xs text-center text-sm text-slate-400">
                  💡 {step.exercise!.formTips[0]}
                </p>
              )}
            </>
          )}

          {/* בקרות */}
          {!isGetReady && (
            <div className="mt-auto flex items-center gap-3 pt-6">
              <button
                className="btn-ghost"
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx <= 1}
                aria-label="הקודם"
              >
                ⏮
              </button>
              <button className="btn-ghost" onClick={() => setRunning((r) => !r)}>
                {running ? '⏸ השהה' : '▶️ המשך'}
              </button>
              <button className="btn-primary flex-1 text-lg" onClick={onPrimary}>
                {isReps ? 'סיימתי ✓' : 'דלג ⏭'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

~~~~

---
*ערכת Plum Sunset · התיישר ל-DESIGN_BRIEF.md בכל שינוי עתידי.*
