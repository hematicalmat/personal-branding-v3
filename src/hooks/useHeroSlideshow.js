import { useCallback, useEffect, useState } from 'react'

const FIRST_SLIDE_DELAY_MS = 4000
const DEFAULT_SLIDE_DELAY_MS = 3000

/**
 * Manages infinite-loop horizontal hero slideshow timing, image orientation,
 * and graceful fallback tracking when an image fails to load.
 */
export function useHeroSlideshow(slideCount) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const [orientations, setOrientations] = useState({})
  const [failedSlides, setFailedSlides] = useState({})

  useEffect(() => {
    if (slideCount <= 1 || slideIndex >= slideCount) return

    const delay = slideIndex === 0 ? FIRST_SLIDE_DELAY_MS : DEFAULT_SLIDE_DELAY_MS
    const timer = window.setTimeout(() => {
      setSlideIndex((current) => current + 1)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [slideIndex, slideCount])

  const handleTransitionEnd = useCallback(
    (event) => {
      if (event.propertyName !== 'transform') return
      if (slideIndex !== slideCount) return

      setTransitionEnabled(false)
      setSlideIndex(0)

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setTransitionEnabled(true)
        })
      })
    },
    [slideIndex, slideCount]
  )

  const handleImageLoad = useCallback((imageIndex, img) => {
    const orientation =
      img.naturalWidth > img.naturalHeight ? 'landscape' : 'portrait'

    setOrientations((current) =>
      current[imageIndex] === orientation
        ? current
        : { ...current, [imageIndex]: orientation }
    )
  }, [])

  const handleImageError = useCallback((imageIndex) => {
    setFailedSlides((current) =>
      current[imageIndex] ? current : { ...current, [imageIndex]: true }
    )
  }, [])

  return {
    slideIndex,
    transitionEnabled,
    orientations,
    failedSlides,
    handleTransitionEnd,
    handleImageLoad,
    handleImageError,
  }
}
