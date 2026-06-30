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

