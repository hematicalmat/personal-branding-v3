import { useState } from 'react'
import { FEATURE_FRAME_DATA } from '../data/portfolio'

const BLANK_LINE_WIDTHS = ['26%', '64%', '100%', '100%', '84%']

export function ShowcaseFrameSection() {
  const { imageSrc, alt, kicker, heading, summary, details } =
    FEATURE_FRAME_DATA
  const [failedSrc, setFailedSrc] = useState('')
  const hasImage = Boolean(imageSrc) && failedSrc !== imageSrc
  const hasBioContent = Boolean(
    kicker || heading || summary || details?.length > 0
  )

  return (
    <section id="featured-frame" className="showcase-section">
      <div className="showcase-layout">
        <div className={`showcase-frame ${hasImage ? 'has-image' : ''}`.trim()}>
          <div
            className={`showcase-frame-inner ${hasImage ? 'has-image' : ''}`.trim()}
          >
            {hasImage && (
              <img
                src={imageSrc}
                alt={alt}
                className="showcase-frame-img"
                loading="lazy"
                decoding="async"
                onError={() => setFailedSrc(imageSrc)}
              />
            )}
          </div>
        </div>

        <article className="showcase-bio">
          {hasBioContent ? (
            <>
              {kicker && (
                <p className="showcase-bio-kicker shine-target">{kicker}</p>
              )}
              {heading && (
                <h2 className="showcase-bio-heading shine-target">{heading}</h2>
              )}
              {summary && (
                <p className="showcase-bio-summary shine-target">{summary}</p>
              )}

              {details?.length > 0 && (
                <dl className="showcase-bio-list">
                  {details.map((item) => (
                    <div key={item.label} className="showcase-bio-item">
                      <dt className="shine-target">{item.label}</dt>
                      <dd className="shine-target">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </>
          ) : (
            <div className="showcase-bio-blanks" aria-hidden="true">
              {BLANK_LINE_WIDTHS.map((width, index) => (
                <span
                  key={index}
                  className={`showcase-bio-blank-line ${index < 2 ? 'is-heading' : ''}`.trim()}
                  style={{ width }}
                />
              ))}

              <div className="showcase-bio-blank-grid">
                {[0, 1, 2, 3].map((slot) => (
                  <span key={slot} className="showcase-bio-blank-line" />
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}
