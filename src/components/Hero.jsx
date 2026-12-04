import { useEffect, useRef } from 'react'
import { HERO_DATA } from '../data/portfolio'
import { useHeroSlideshow } from '../hooks/useHeroSlideshow'

function easeInOutCubic(progress) {
  return progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2
}

export function Hero({ isMusicPlaying, onToggleMusic, tickControls }) {
  const { slides, firstName, lastName, pageLinks } = HERO_DATA
  const scrollAnimRef = useRef(null)
  const {
    slideIndex,
    transitionEnabled,
    orientations,
    failedSlides,
    handleTransitionEnd,
    handleImageLoad,
    handleImageError,
  } = useHeroSlideshow(slides.length)

  const trackSlides = [...slides, slides[0]]

  useEffect(() => {
    const cancelScrollAnimation = () => {
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current)
        scrollAnimRef.current = null
      }
    }

    window.addEventListener('wheel', cancelScrollAnimation, { passive: true })
    window.addEventListener('touchstart', cancelScrollAnimation, {
      passive: true,
    })

    return () => {
      cancelScrollAnimation()
      window.removeEventListener('wheel', cancelScrollAnimation)
      window.removeEventListener('touchstart', cancelScrollAnimation)
    }
  }, [])

  const handlePageLinkClick = (event, targetId) => {
    event.preventDefault()
    tickControls?.unlockAudio?.()
    tickControls?.playTick?.()

    const target = document.getElementById(targetId)
    if (!target) return

    if (scrollAnimRef.current !== null) {
      cancelAnimationFrame(scrollAnimRef.current)
      scrollAnimRef.current = null
    }

    const startY = window.scrollY
    const targetY = target.getBoundingClientRect().top + window.scrollY
    const delta = targetY - startY

    if (Math.abs(delta) < 1) return

    const duration = Math.min(1400, Math.max(650, Math.abs(delta) * 0.42))
    const startTime = performance.now()

    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = easeInOutCubic(progress)

      window.scrollTo({
        top: startY + delta * eased,
        behavior: 'instant',
      })

      if (progress < 1) {
        scrollAnimRef.current = requestAnimationFrame(step)
      } else {
        scrollAnimRef.current = null
        window.history.replaceState(null, '', `#${targetId}`)
      }
    }

    scrollAnimRef.current = requestAnimationFrame(step)
  }

  return (
    <section id="about" className="hero">
      <div className="hero-background" aria-hidden="true">
        <div
          className={`hero-slider ${transitionEnabled ? '' : 'no-transition'}`.trim()}
          style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {trackSlides.map((slide, index) => {
            const imageIndex = index === slides.length ? 0 : index
            const isFailed = Boolean(failedSlides[imageIndex])
            const objectFit =
              orientations[imageIndex] === 'landscape' ? 'cover' : 'contain'

            return (
              <div
                key={`${slide.id}-${index}`}
                className="hero-slide-frame"
              >
                {!isFailed && (
                  <img
                    src={slide.src}
                    srcSet={slide.srcSet}
                    sizes={slide.sizes}
                    alt=""
                    draggable={false}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    className="hero-slide"
                    style={{ objectFit }}
                    onLoad={(event) => handleImageLoad(imageIndex, event.currentTarget)}
                    onError={() => handleImageError(imageIndex)}
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      <nav className="hero-page-nav" aria-label="Navigasi page utama">
        {pageLinks.map((page) => (
          <a
            key={page.id}
            href={`#${page.id}`}
            className="hero-page-link"
            onClick={(event) => handlePageLinkClick(event, page.id)}
          >
            <span>{page.label}</span>
          </a>
        ))}
      </nav>

      <div className="hero-content">
        <div className="hero-name-lockup">
          <h1 className="shine-target">
            <span className="hero-name-first">{firstName}</span> {lastName}
          </h1>

          <svg
            className="hero-name-flourish"
            viewBox="0 0 640 36"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="hero-flourish-gold"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#a98b58" stopOpacity="0" />
                <stop offset="18%" stopColor="#dfc797" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#f0dfb8" stopOpacity="1" />
                <stop offset="82%" stopColor="#b99b68" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#e6d2a9" stopOpacity="0" />
              </linearGradient>
              <linearGradient
                id="hero-flourish-glint"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#f0dfb8" stopOpacity="0" />
                <stop offset="50%" stopColor="#fff4d6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#f0dfb8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              className="hero-flourish-main"
              d="M 16 20 C 120 30, 225 6, 325 17 C 425 28, 520 9, 624 19"
              stroke="url(#hero-flourish-gold)"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              className="hero-flourish-echo"
              d="M 88 25 C 210 13, 350 31, 552 15"
              stroke="url(#hero-flourish-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.6"
              strokeLinecap="round"
            />
            <path
              className="hero-flourish-glint"
              d="M 16 20 C 120 30, 225 6, 325 17 C 425 28, 520 9, 624 19"
              stroke="url(#hero-flourish-glint)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M 325 13.5 L 328.5 17 L 325 20.5 L 321.5 17 Z"
              fill="#f0dfb8"
              fillOpacity="0.92"
            />
          </svg>
        </div>

        <button
          type="button"
          className="music-toggle"
          onClick={onToggleMusic}
          aria-pressed={isMusicPlaying}
          aria-label={isMusicPlaying ? 'Turn music off' : 'Turn music on'}
        >
          {isMusicPlaying ? 'MUSIC ON ♪' : 'MUSIC OFF ♫'}
        </button>
      </div>
    </section>
  )
}
