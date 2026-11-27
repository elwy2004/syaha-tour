import Image from 'next/image'
import { photos, type PhotoKey } from '@/content/photos'

type Props = {
  name: PhotoKey
  /** Responsive sizes hint, e.g. "(max-width: 900px) 100vw, 50vw" */
  sizes: string
  className?: string
  /** Extra classes on the frame: ratio-*, media--hover, parallax, reveal-media */
  frame?: string
  preload?: boolean
  alt?: string
  style?: React.CSSProperties
}

/** A framed, cropped photograph that fills its container. */
export function Photo({ name, sizes, className = '', frame = '', preload, alt, style }: Props) {
  const p = photos[name]
  return (
    <div className={`media ${frame} ${className}`.trim()} style={style}>
      <Image
        src={p.src}
        alt={alt ?? p.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        fetchPriority={preload ? 'high' : undefined}
        quality={75}
      />
    </div>
  )
}
