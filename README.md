# אתגר החודש 🏆

אפליקציית אימון יומי קצר (~15 דק') ללא ציוד — אתגר 28 יום של תרגילי משקל גוף.
PWA מבוססת React + Vite + TypeScript, עברית RTL, אופליין-פירסט.

📄 תכנון מלא: [PLAN.md](./PLAN.md)

## הרצה

```bash
npm install
npm run dev        # http://localhost:5174  (host פתוח לגישה מהטלפון)
npm run build      # בדיקת טיפוסים + build לפרודקשן
npm run preview    # תצוגת build
```

גישה מהטלפון: הרץ `npm run dev` ופתח את כתובת ה-IP המקומית שמודפסת, או דרך Cloudflare tunnel.

## מצב נוכחי

- ✅ **Phase 0** — שלד: Vite+React+TS, Tailwind RTL, PWA, routing, Zustand + IndexedDB
- ✅ **Phase 1** — נתונים: ~36 תרגילים עם טיפים, תוכנית 28 יום הדרגתית; מפת אתגר, תצוגת יום, אונבורדינג, ספרייה, התקדמות, הגדרות
- ✅ **Phase 2** — נגן אימון מודרך: הכנה 3-2-1 → תרגיל (וידאו/אנימציית SVG + ספירה/טיימר + טיפ) → מנוחה (טיימר + הבא בתור) → סיום (סיכום + מאמץ). ספירה קולית בעברית + ביפים.
- ✅ **הדגמות תרגיל** — וידאו אמיתי מ-Pixabay/Pexels (מושתק, בלולאה) עם fallback אוטומטי לאנימציית SVG חיה. הורדה: `PIXABAY_API_KEY=xxx npm run fetch-videos` (מדחיס עם ffmpeg ל-~480p). סקירת רלוונטיות: `npm run dev` → `/review.html`.
- ✅ **Phase 3** — מעברי מסך חלקים (framer-motion)
- ✅ **Phase 4** — תוצאות נראות: גרף משקל (Recharts), 9 תגים/הישגים, תמונות לפני/אחרי (IndexedDB)
- ⬜ **Phase 5** — העלאה לטלפון (Cloudflare tunnel / אירוח). קאש וידאו + נגישות כבר מוגדרים.

## מבנה

```
src/
  data/        exercises.ts · program.ts   (ספריית תרגילים + תוכנית 28 יום)
  lib/         db.ts · progress.ts · audio.ts
  store/       useStore.ts   (Zustand + persistence)
  screens/     Home · DayPreview · Workout · Progress · Library · Settings · Onboarding
  components/  BottomNav · ProgressRing
  types/       index.ts
```
