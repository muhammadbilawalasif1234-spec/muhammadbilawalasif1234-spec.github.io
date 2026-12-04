import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Expand, Play, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { TouchEvent } from 'react'
import type { ProjectMedia } from '../data/projectMedia'

interface ProjectMediaShowcaseProps {
  projectName: string
  media: ProjectMedia
  compact?: boolean
}

export default function ProjectMediaShowcase({
  projectName,
  media,
  compact = false,
}: ProjectMediaShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeMode, setActiveMode] = useState<'screens' | 'video'>(
    media.videoSrc && media.images.length === 0 ? 'video' : 'screens',
  )
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const didSwipe = useRef(false)
  const activeImage = media.images[activeIndex]
  const hasImages = media.images.length > 0

  const showImage = useCallback((index: number) => {
    setActiveIndex((index + media.images.length) % media.images.length)
  }, [media.images.length])

  useEffect(() => {
    if (!lightboxOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false)
      if (event.key === 'ArrowLeft' && hasImages) showImage(activeIndex - 1)
      if (event.key === 'ArrowRight' && hasImages) showImage(activeIndex + 1)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, hasImages, lightboxOpen, showImage])

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return

    const distance = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(distance) < 45 || !hasImages) return

    didSwipe.current = true
    showImage(activeIndex + (distance < 0 ? 1 : -1))
  }

  return (
    <div className={`media-showcase${compact ? ' media-showcase-compact' : ''}`}>
      {media.videoSrc && (
        <div className="media-mode-switch" role="tablist" aria-label={`${projectName} media`}>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'screens'}
            className={activeMode === 'screens' ? 'media-mode-active' : ''}
            onClick={() => setActiveMode('screens')}
          >
            Screens
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'video'}
            className={activeMode === 'video' ? 'media-mode-active' : ''}
            onClick={() => setActiveMode('video')}
          >
            <Play size={12} /> Live Demo Video
          </button>
        </div>
      )}

      {activeMode === 'video' && media.videoSrc ? (
        <div className="media-video-stage">
          <video src={media.videoSrc} controls playsInline preload="metadata" aria-label={`${projectName} demo video`} />
        </div>
      ) : (
        <>
          <div
            className="media-stage"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX
              didSwipe.current = false
            }}
            onTouchEnd={handleTouchEnd}
          >
            {hasImages ? (
              <>
                <button
                  type="button"
                  className="media-device"
                  onClick={() => {
                    if (didSwipe.current) {
                      didSwipe.current = false
                      return
                    }
                    setLightboxOpen(true)
                  }}
                  aria-label={`Open ${activeImage.label} screenshot in full screen`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={activeImage.src}
                      src={activeImage.src}
                      alt={`${projectName} — ${activeImage.label}`}
                      loading="lazy"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                    />
                  </AnimatePresence>
                  <span className="media-expand"><Expand size={14} /></span>
                </button>
                {media.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="media-arrow media-arrow-left"
                      onClick={() => showImage(activeIndex - 1)}
                      aria-label="Previous screenshot"
                    >
                      <ArrowLeft size={17} />
                    </button>
                    <button
                      type="button"
                      className="media-arrow media-arrow-right"
                      onClick={() => showImage(activeIndex + 1)}
                      aria-label="Next screenshot"
                    >
                      <ArrowRight size={17} />
                    </button>
                  </>
                )}
              </>
            ) : (
              <div className="media-empty-state">
                <span className="media-empty-icon"><Play size={18} /></span>
                <strong>More to see soon</strong>
                <span>Screenshots and a live app preview are on the way.</span>
              </div>
            )}
          </div>

          {hasImages && activeImage && (
            <div className="media-caption">
              <span>{activeImage.label}</span>
              <span>{String(activeIndex + 1).padStart(2, '0')} / {String(media.images.length).padStart(2, '0')}</span>
            </div>
          )}

          {hasImages && media.images.length > 1 && (
            <div className="media-thumbnails" aria-label={`${projectName} screenshots`}>
              {media.images.map((image, index) => (
                <button
                  type="button"
                  key={image.src}
                  className={index === activeIndex ? 'media-thumbnail media-thumbnail-active' : 'media-thumbnail'}
                  onClick={() => showImage(index)}
                  aria-label={`Show ${image.label} screenshot`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                >
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <AnimatePresence>
        {lightboxOpen && activeImage && (
          <motion.div
            className="media-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} screenshot preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setLightboxOpen(false)
            }}
          >
            <button type="button" className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Close preview">
              <X size={21} />
            </button>
            {media.images.length > 1 && (
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow-left"
                onClick={() => showImage(activeIndex - 1)}
                aria-label="Previous screenshot"
              >
                <ArrowLeft size={21} />
              </button>
            )}
            <motion.img
              key={activeImage.src}
              src={activeImage.src}
              alt={`${projectName} — ${activeImage.label}`}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18 }}
            />
            {media.images.length > 1 && (
              <button
                type="button"
                className="lightbox-arrow lightbox-arrow-right"
                onClick={() => showImage(activeIndex + 1)}
                aria-label="Next screenshot"
              >
                <ArrowRight size={21} />
              </button>
            )}
            <span className="lightbox-caption">{activeImage.label} · {activeIndex + 1} of {media.images.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
