import { useCallback, useEffect, useRef, useState } from 'react'

const GESTURE_EVENTS = [
  'pointerdown',
  'touchstart',
  'click',
  'keydown',
  'wheel',
  'scroll',
]
const DEFAULT_VOLUME = 0.35

/**
 * Controls background audio playback with consistent volume, one-time
 * user-gesture autoplay unlock, and responsive manual toggle support.
 */
export function useBackgroundMusic(volume = DEFAULT_VOLUME) {
  const audioRef = useRef(null)
  const interactedRef = useRef(false)
  const detachRef = useRef(null)
  const togglingRef = useRef(false)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let attempting = false

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handlePause)

    const detachListeners = () => {
      GESTURE_EVENTS.forEach((eventName) => {
        window.removeEventListener(eventName, attemptAutoStart)
      })
    }

    detachRef.current = detachListeners

    const attemptAutoStart = (event) => {
      if (interactedRef.current || attempting) return
      if (event.target?.closest?.('.music-toggle')) return

      audio.volume = volume
      attempting = true

      audio
        .play()
        .then(() => {
          interactedRef.current = true
          setIsPlaying(true)
          detachListeners()
        })
        .catch(() => {
          attempting = false
          setIsPlaying(false)
        })
    }

    GESTURE_EVENTS.forEach((eventName) => {
      window.addEventListener(eventName, attemptAutoStart, { passive: true })
    })

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handlePause)
      detachListeners()
      detachRef.current = null
    }
  }, [volume])

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current
    if (!audio || togglingRef.current) return

    interactedRef.current = true
    detachRef.current?.()
    audio.volume = volume

    if (audio.paused) {
      togglingRef.current = true
      setIsPlaying(true)
      try {
        await audio.play()
      } catch {
        setIsPlaying(false)
      } finally {
        togglingRef.current = false
      }
    } else {
      audio.pause()
      setIsPlaying(false)
    }
  }, [volume])

  return {
    audioRef,
    isPlaying,
    toggleMusic,
  }
}
