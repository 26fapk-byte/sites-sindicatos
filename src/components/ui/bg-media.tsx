// Baseado no BgMedia da Cult UI (cult-ui.com/docs/components/bg-media),
// adaptado: aceita conteúdo por cima (children), vídeo em loop, poster e overlay mais forte.
import React, { useRef, useState } from 'react'
import { cva } from 'class-variance-authority'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

type OverlayVariant = 'none' | 'light' | 'dark' | 'brand'
type MediaType = 'image' | 'video'

const backgroundVariants = cva('relative w-full overflow-hidden', {
  variants: {
    overlay: {
      none: '',
      light: 'before:absolute before:inset-0 before:z-[1] before:bg-white before:opacity-30',
      dark: 'before:absolute before:inset-0 before:z-[1] before:bg-black before:opacity-55',
      brand:
        'before:absolute before:inset-0 before:z-[1] before:bg-gradient-to-r before:from-[var(--escuro)] before:via-[var(--escuro)]/85 before:to-[var(--escuro)]/40',
    },
  },
  defaultVariants: { overlay: 'brand' },
})

interface BackgroundMediaProps {
  variant?: OverlayVariant
  type?: MediaType
  src: string
  poster?: string
  alt?: string
  className?: string
  children?: React.ReactNode
}

export const BackgroundMedia: React.FC<BackgroundMediaProps> = ({
  variant = 'brand',
  type = 'image',
  src,
  poster,
  alt = '',
  className,
  children,
}) => {
  const [isPlaying, setIsPlaying] = useState(true)
  const mediaRef = useRef<HTMLVideoElement | null>(null)

  const toggle = () => {
    const v = mediaRef.current
    if (!v) return
    if (isPlaying) v.pause()
    else v.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <div className={cn(backgroundVariants({ overlay: variant }), className)}>
      {type === 'video' ? (
        <video
          ref={mediaRef}
          aria-hidden="true"
          muted
          loop
          autoPlay
          playsInline
          poster={poster}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : (
        <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
      )}
      <div className="relative z-[2]">{children}</div>
      {type === 'video' && (
        <button
          aria-label={isPlaying ? 'Pausar vídeo' : 'Tocar vídeo'}
          onClick={toggle}
          className="absolute right-4 bottom-4 z-[3] grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  )
}

export default BackgroundMedia
