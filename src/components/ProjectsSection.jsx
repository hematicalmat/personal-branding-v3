import { PROJECT_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <SectionHeader
        label={PROJECT_DATA.label}
        headingLead={PROJECT_DATA.headingLead}
        headingEmphasis={PROJECT_DATA.headingEmphasis}
        className="portfolio-heading"
      />

      <article className="project-feature">
        <p className="project-kicker shine-target">{PROJECT_DATA.kicker}</p>
        <h3 className="shine-target">{PROJECT_DATA.title}</h3>

        {PROJECT_DATA.paragraphs.map((paragraph, index) => (
          <p key={index} className="shine-target">
            {paragraph}
          </p>
        ))}

        <div className="project-metrics">
          {PROJECT_DATA.metrics.map((metric) => (
            <div key={metric.label}>
              <strong className="shine-target">{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>

        <a
          className="project-link shine-target"
          href={PROJECT_DATA.link.href}
          target="_blank"
          rel="noreferrer"
        >
          {PROJECT_DATA.link.label}
        </a>
      </article>
    </section>
  )
}
