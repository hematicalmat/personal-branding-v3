import { useCallback, useEffect, useRef, useState } from 'react'

function normalizeIndex(angleDeg, count) {
  const step = 360 / count
  const slot = Math.round(-angleDeg / step)
  return ((slot % count) + count) % count
}

function shortestEquivalentAngle(targetBase, currentAngle) {
  let diff = ((targetBase - currentAngle) % 360 + 540) % 360 - 180
  return currentAngle + diff
}

export function Carousel3D({ items, label = 'Interactive 3D image gallery' }) {
  const viewportRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const angleRef = useRef(0)
  const velocityRef = useRef(0)
  const targetAngleRef = useRef(null)
  const isDraggingRef = useRef(false)
  const pointerIdRef = useRef(null)
  const lastXRef = useRef(0)
  const lastTimeRef = useRef(0)
  const dragDistanceRef = useRef(0)
  const pressedIndexRef = useRef(null)
  const hasCapturedRef = useRef(false)
  const rafRef = useRef(0)
  const activeIndexRef = useRef(0)
  const lastScrollYRef = useRef(
    typeof window !== 'undefined' ? window.scrollY : 0
  )

  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [failedImages, setFailedImages] = useState({})
  const closeBtnRef = useRef(null)

  const count = items.length
  const step = 360 / count

  const applyTransforms = useCallback(
    (angleDeg) => {
      const containerW = viewportRef.current?.clientWidth || 720
      const radiusX = Math.min(Math.max(containerW * 0.34, 128), 285)
      const radiusZ = Math.min(Math.max(containerW * 0.22, 85), 185)

      for (let i = 0; i < count; i += 1) {
        const el = cardRefs.current[i]
        if (!el) continue

        const rel = ((i * step + angleDeg) % 360 + 540) % 360 - 180
        const rad = (rel * Math.PI) / 180
        const depth = Math.cos(rad)
        const depthNorm = (depth + 1) / 2

        const x = Math.sin(rad) * radiusX
        const z = depth * radiusZ
        const scale = 0.68 + 0.32 * depthNorm
        const rotateY = -rel * 0.42
        const opacity = 0.22 + 0.78 * Math.max(0, (depth + 0.7) / 1.7)
        const brightness = 0.62 + 0.38 * depthNorm

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = String(Math.round(depthNorm * 100))
        el.style.filter = `brightness(${brightness.toFixed(2)})`
      }

      if (stageRef.current) {
        const tiltX = Math.max(-9, Math.min(9, velocityRef.current * 4.5))
        stageRef.current.style.transform = `rotateX(${tiltX.toFixed(2)}deg)`
      }

      const nextIndex = normalizeIndex(angleDeg, count)
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
      }
    },
    [count, step]
  )

  const stopAnimation = useCallback(() => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }, [])

  const startPhysicsLoop = useCallback(() => {
    stopAnimation()
    let prevTime = performance.now()

    const tick = (now) => {
      const dt = Math.min(now - prevTime, 48)
      prevTime = now

      if (isDraggingRef.current) {
        rafRef.current = 0
        return
      }

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current
        if (Math.abs(diff) < 0.08) {
          angleRef.current = targetAngleRef.current
          targetAngleRef.current = null
          applyTransforms(angleRef.current)
          rafRef.current = 0
          return
        }
        angleRef.current += diff * Math.min(1, dt * 0.0045)
        applyTransforms(angleRef.current)
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      if (Math.abs(velocityRef.current) > 0.007) {
        angleRef.current += velocityRef.current * dt
        velocityRef.current *= Math.pow(0.95, dt / 16.67)
        applyTransforms(angleRef.current)
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      velocityRef.current = 0
      targetAngleRef.current = Math.round(angleRef.current / step) * step
      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)
  }, [applyTransforms, step, stopAnimation])

  useEffect(() => {
    applyTransforms(angleRef.current)
    lastScrollYRef.current = window.scrollY

    const handleResize = () => applyTransforms(angleRef.current)
    const handleScroll = () => {
      const currentY = window.scrollY
      const dy = currentY - lastScrollYRef.current
      lastScrollYRef.current = currentY

      if (isDraggingRef.current || dy === 0 || !viewportRef.current) return

      const rect = viewportRef.current.getBoundingClientRect()
      if (rect.bottom < -80 || rect.top > window.innerHeight + 80) return

      targetAngleRef.current = null
      velocityRef.current = Math.max(
        -0.084,
        Math.min(0.084, velocityRef.current - dy * 0.00066)
      )

      if (!rafRef.current) {
        startPhysicsLoop()
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      stopAnimation()
    }
  }, [applyTransforms, startPhysicsLoop, stopAnimation])

  const handlePointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return

    stopAnimation()

    const cardEl = event.target?.closest?.('[data-carousel-index]')
    const rawIndex = cardEl
      ? Number(cardEl.getAttribute('data-carousel-index'))
      : Number.NaN
    pressedIndexRef.current = Number.isFinite(rawIndex) ? rawIndex : null
    hasCapturedRef.current = false

    isDraggingRef.current = true
    pointerIdRef.current = event.pointerId
    targetAngleRef.current = null
    velocityRef.current = 0
    dragDistanceRef.current = 0
    lastXRef.current = event.clientX
    lastTimeRef.current = performance.now()
  }

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current || event.pointerId !== pointerIdRef.current) return

    const now = performance.now()
    const dx = event.clientX - lastXRef.current
    const dt = Math.max(now - lastTimeRef.current, 1)

    dragDistanceRef.current += Math.abs(dx)
    if (dragDistanceRef.current > 4 && !hasCapturedRef.current) {
      hasCapturedRef.current = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }

    const deltaAngle = dx * 0.14
    angleRef.current += deltaAngle
    velocityRef.current = (deltaAngle / dt) * 0.35

    lastXRef.current = event.clientX
    lastTimeRef.current = now
    applyTransforms(angleRef.current)
  }

  const rotateToIndex = useCallback(
    (targetIndex) => {
      const wrapped = ((targetIndex % count) + count) % count
      velocityRef.current = 0
      targetAngleRef.current = shortestEquivalentAngle(
        -wrapped * step,
        angleRef.current
      )
      startPhysicsLoop()
    },
    [count, startPhysicsLoop, step]
  )

  const finishDrag = (event) => {
    if (!isDraggingRef.current || event.pointerId !== pointerIdRef.current) return

    isDraggingRef.current = false
    pointerIdRef.current = null

    if (hasCapturedRef.current) {
      hasCapturedRef.current = false
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture?.(event.pointerId)
      }
    }

    const clickedIndex = pressedIndexRef.current
    pressedIndexRef.current = null

    if (
      event.type === 'pointerup' &&
      dragDistanceRef.current < 8 &&
      clickedIndex !== null
    ) {
      rotateToIndex(clickedIndex)
      setLightboxIndex(clickedIndex)
      return
    }

    startPhysicsLoop()
  }

  useEffect(() => {
    if (lightboxIndex === null) return

    const viewportEl = viewportRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleModalKey = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setLightboxIndex((prev) => {
          const next = ((prev - 1) % count + count) % count
          rotateToIndex(next)
          return next
        })
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        setLightboxIndex((prev) => {
          const next = (prev + 1) % count
          rotateToIndex(next)
          return next
        })
      }
    }

    window.addEventListener('keydown', handleModalKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleModalKey)
      viewportEl?.focus()
    }
  }, [lightboxIndex, count, rotateToIndex])

  const rotateBy = (direction) => {
    velocityRef.current = 0
    const base =
      targetAngleRef.current !== null
        ? targetAngleRef.current
        : Math.round(angleRef.current / step) * step
    targetAngleRef.current = base + direction * step
    startPhysicsLoop()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      rotateBy(1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      rotateBy(-1)
    }
  }

  return (
    <div className="carousel3d-wrapper">
      <div
        ref={viewportRef}
        className="carousel3d-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={handleKeyDown}
      >
        <div ref={stageRef} className="carousel3d-stage">
          {items.map((item, index) => {
            const hasImage = Boolean(item.src) && !failedImages[item.id]
            const isFront = index === activeIndex

            return (
              <figure
                key={item.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                data-carousel-index={index}
                className={`carousel3d-card ${isFront ? 'is-front' : ''}`.trim()}
              >
                <div className="carousel3d-media">
                  {hasImage ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="carousel3d-img"
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                    />
                  ) : (
                    <div className="carousel3d-placeholder">
                      <span className="carousel3d-placeholder-cat shine-target">
                        {item.category}
                      </span>
                      <span className="carousel3d-placeholder-title shine-target">
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>
              </figure>
            )
          })}
        </div>
      </div>

      {lightboxIndex !== null && items[lightboxIndex] && (
        <div
          className="carousel3d-lightbox-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setLightboxIndex(null)
            }
          }}
        >
          <div
            className="carousel3d-lightbox-card"
            role="dialog"
            aria-modal="true"
            aria-label={items[lightboxIndex].title}
          >
            <div className="carousel3d-lightbox-header">
              <h3 className="carousel3d-lightbox-title shine-target">
                {items[lightboxIndex].title}
              </h3>

              <button
                ref={closeBtnRef}
                type="button"
                className="intro-modal-close"
                onClick={() => setLightboxIndex(null)}
                aria-label="Tutup paparan gambar"
              >
                ×
              </button>
            </div>

            <div className="carousel3d-lightbox-stage">
              <button
                type="button"
                className="carousel3d-lightbox-nav"
                aria-label="Frame sebelumnya"
                onClick={() => {
                  const next = ((lightboxIndex - 1) % count + count) % count
                  rotateToIndex(next)
                  setLightboxIndex(next)
                }}
              >
                ‹
              </button>

              <div className="carousel3d-lightbox-media">
                {Boolean(items[lightboxIndex].src) &&
                  !failedImages[items[lightboxIndex].id] ? (
                  <img
                    src={items[lightboxIndex].src}
                    alt={items[lightboxIndex].title}
                    className="carousel3d-lightbox-img"
                  />
                ) : (
                  <div className="carousel3d-placeholder carousel3d-placeholder--large">
                    <span className="carousel3d-placeholder-cat shine-target">
                      {items[lightboxIndex].category}
                    </span>
                    <span className="carousel3d-placeholder-title shine-target">
                      {items[lightboxIndex].title}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="carousel3d-lightbox-nav"
                aria-label="Frame seterusnya"
                onClick={() => {
                  const next = (lightboxIndex + 1) % count
                  rotateToIndex(next)
                  setLightboxIndex(next)
                }}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
