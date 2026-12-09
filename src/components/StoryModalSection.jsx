import { useEffect, useRef, useState } from 'react'
import { Carousel3D } from './Carousel3D'

function renderParagraph(item) {
  if (typeof item === 'string') return item

  return item.map((segment, index) =>
    typeof segment === 'string' ? (
      segment
    ) : (
      <strong key={index}>{segment.strong}</strong>
    )
  )
}

export function StoryModalSection({ id, data, variant = 'gradient' }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const triggerRef = useRef(null)
  const closeRef = useRef(null)
  const modalTitleId = `${id}-modal-title`

  useEffect(() => {
    if (!isModalOpen) return

    const triggerElement = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerElement?.focus()
    }
  }, [isModalOpen])

  const renderEmphasis = () => {
    if (!data.useStraightDash) {
      return (
        <strong className="intro-emphasis intro-emphasis--wide">
          {data.emphasis}
        </strong>
      )
    }

    const [prefix, suffix] = data.emphasis.split('-')
    return (
      <strong className="intro-emphasis" aria-label={data.emphasis}>
        <span className="intro-emphasis-part">
          {prefix}
          <span className="intro-dash" aria-hidden="true" />
        </span>
        <span className="intro-emphasis-part">{suffix}</span>
      </strong>
    )
  }

  const variantClass =
    variant === 'flat'
      ? 'intro-section--flat'
      : variant === 'surface'
        ? 'intro-section--surface'
        : ''

  const hasReadingCard = Boolean(
    data.buttonLabel && data.modalParagraphs?.length
  )

  return (
    <section
      id={id}
      className={`intro-section ${variantClass}`.trim()}
    >
      <div className="intro-content">
        <p className="intro-statement shine-target">
          {data.lead} {renderEmphasis()}
        </p>

        {hasReadingCard && (
          <div className="intro-cta-wrap">
            <span
              className="intro-cta-arrow intro-cta-arrow--left"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M 4 12 L 19 12 M 13 6 L 19 12 L 13 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>

            <button
              ref={triggerRef}
              type="button"
              className="intro-cta-btn"
              onClick={() => setIsModalOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
            >
              {data.buttonLabel}
            </button>

            <span
              className="intro-cta-arrow intro-cta-arrow--right"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path
                  d="M 20 12 L 5 12 M 11 6 L 5 12 L 11 18"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        )}

        {data.links?.length > 0 && (
          <nav className="story-links" aria-label={data.modalTitle}>
            {data.links.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  className="story-link shine-target"
                  href={item.href}
                  {...(item.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : {})}
                >
                  {item.label}
                </a>
              ) : (
                <span
                  key={item.label}
                  className="story-link story-link--inactive shine-target"
                >
                  {item.label}
                </span>
              )
            )}
          </nav>
        )}

        {data.gallery?.length > 0 && (
          <Carousel3D
            items={data.gallery}
            label={`${data.modalTitle} gallery`}
          />
        )}
      </div>

      {hasReadingCard && isModalOpen && (
        <div
          className="intro-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false)
            }
          }}
        >
          <div
            className="intro-modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
          >
            <div className="intro-modal-header">
              <h2 id={modalTitleId} className="intro-modal-title shine-target">
                {data.modalTitle}
              </h2>
              <button
                ref={closeRef}
                type="button"
                className="intro-modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup paparan"
              >
                ×
              </button>
            </div>

            <div className="intro-modal-body">
              {data.modalSubtitle && (
                <h3 className="intro-modal-subtitle shine-target">
                  {data.modalSubtitle}
                </h3>
              )}

              {data.modalParagraphs.map((item, index) => (
                <p key={index} className="shine-target">
                  {renderParagraph(item)}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
