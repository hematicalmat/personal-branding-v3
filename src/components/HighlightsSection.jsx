import { HIGHLIGHTS_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export function HighlightsSection() {
  return (
    <section id="highlights" className="portfolio-section">
      <SectionHeader
        label={HIGHLIGHTS_DATA.label}
        headingLead={HIGHLIGHTS_DATA.headingLead}
        headingEmphasis={HIGHLIGHTS_DATA.headingEmphasis}
        className="portfolio-heading"
      />

      <div className="highlights-grid">
        {HIGHLIGHTS_DATA.groups.map((group) => (
          <article className="highlight-group" key={group.title}>
            <h3 className="shine-target">{group.title}</h3>
            {group.items.map((item) => (
              <p key={item} className="shine-target">
                {item}
              </p>
            ))}
          </article>
        ))}
      </div>

      <div className="language-row">
        <h3 className="shine-target">Languages</h3>
        {HIGHLIGHTS_DATA.languages.map((lang) => (
          <p key={lang.name} className="shine-target">
            <strong>{lang.name}</strong> — {lang.level}
          </p>
        ))}
      </div>
    </section>
  )
}
