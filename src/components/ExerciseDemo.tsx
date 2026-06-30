import { useState } from 'react'
import type { Exercise } from '@/types'
import ExerciseAnimation from './ExerciseAnimation'
import { EXERCISE_VIDEOS } from '@/data/exerciseVideos'

// מציג הדגמת תרגיל: וידאו אם קיים (וזמין), אחרת אנימציית SVG.
// fallback אוטומטי לאנימציה אם הווידאו נכשל (למשל אופליין).
export default function ExerciseDemo({ exercise }: { exercise: Exercise }) {
  const [videoFailed, setVideoFailed] = useState(false)
  const videoUrl = exercise.demoVideoUrl ?? EXERCISE_VIDEOS[exercise.id]
  const useVideo = videoUrl && !videoFailed

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {useVideo ? (
        <video
          src={videoUrl}
          className="h-full w-full object-contain"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <ExerciseAnimation exerciseId={exercise.id} />
      )}
    </div>
  )
}
