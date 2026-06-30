import { useEffect, useRef, useState } from 'react'
import { useStore } from '@/store/useStore'
import { getPhoto } from '@/lib/db'
import type { PhotoEntry } from '@/types'

function PhotoCard({ photo, onRemove }: { photo: PhotoEntry; onRemove: () => void }) {
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    let revoked: string | undefined
    void getPhoto(photo.blobId).then((blob) => {
      if (blob) {
        const u = URL.createObjectURL(blob)
        revoked = u
        setUrl(u)
      }
    })
    return () => {
      if (revoked) URL.revokeObjectURL(revoked)
    }
  }, [photo.blobId])

  return (
    <div className="relative shrink-0">
      {url ? (
        <img src={url} alt={photo.date} className="h-40 w-28 rounded-2xl object-cover" />
      ) : (
        <div className="h-40 w-28 rounded-2xl bg-ink-700" />
      )}
      <span className="absolute bottom-1 right-1 rounded-md bg-ink-900/80 px-1.5 py-0.5 text-[10px]">
        {photo.date.slice(5).replace('-', '/')}
      </span>
      <button
        onClick={onRemove}
        className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900/80 text-xs"
        aria-label="מחק"
      >
        ✕
      </button>
    </div>
  )
}

export default function ProgressPhotos() {
  const photos = useStore((s) => s.photos)
  const addPhoto = useStore((s) => s.addPhoto)
  const removePhoto = useStore((s) => s.removePhoto)
  const inputRef = useRef<HTMLInputElement>(null)

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) void addPhoto(file)
    e.target.value = ''
  }

  return (
    <section className="card">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">תמונות לפני / אחרי</h2>
        <button className="btn-primary !px-4 !py-2 text-sm" onClick={() => inputRef.current?.click()}>
          + הוסף
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={onFile}
        />
      </div>
      {photos.length === 0 ? (
        <p className="text-sm text-slate-500">
          צלם תמונה היום ועוד אחת בעוד שבועיים — ההבדל ידרבן אותך 💪
        </p>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {photos.map((p) => (
            <PhotoCard key={p.blobId} photo={p} onRemove={() => removePhoto(p.blobId)} />
          ))}
        </div>
      )}
    </section>
  )
}
