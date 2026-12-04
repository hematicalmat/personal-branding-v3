import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Synthesizes a subtle, crisp mechanical dial tick via Web Audio API
 * exclusively after user interaction, with mute toggle and cleanup.
 */
export function useMechanicalTick(initialMuted = false) {
  const ctxRef = useRef(null)
  const [isMuted, setIsMuted] = useState(initialMuted)
  const isMutedRef = useRef(initialMuted)

  useEffect(() => {
    isMutedRef.current = isMuted
  }, [isMuted])

  useEffect(() => {
    return () => {
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {})
      }
      ctxRef.current = null
    }
  }, [])

  const ensureContext = useCallback(() => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null

    if (!ctxRef.current || ctxRef.current.state === 'closed') {
      ctxRef.current = new AudioCtx()
    }

    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {})
    }

    return ctxRef.current
  }, [])

  const unlockAudio = useCallback(() => {
    if (isMutedRef.current) return
    ensureContext()
  }, [ensureContext])

  const playTick = useCallback(() => {
    if (isMutedRef.current) return
    const ctx = ensureContext()
    if (!ctx || ctx.state !== 'running') return

    const now = ctx.currentTime

    // Short filtered impulse for crisp mechanical click
    const bufferSize = Math.floor(ctx.sampleRate * 0.016)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const channel = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i += 1) {
      channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28))
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(1750, now)
    filter.Q.setValueAtTime(3.2, now)

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.065, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.016)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(now)
    noise.stop(now + 0.017)

    // Subtle mechanical body transient
    const osc = ctx.createOscillator()
    const oscGain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(640, now)
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.012)

    oscGain.gain.setValueAtTime(0.04, now)
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.014)

    osc.connect(oscGain)
    oscGain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.015)
  }, [ensureContext])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev
      isMutedRef.current = next
      if (!next) {
        ensureContext()
      }
      return next
    })
  }, [ensureContext])

  return {
    isMuted,
    toggleMute,
    unlockAudio,
    playTick,
  }
}
