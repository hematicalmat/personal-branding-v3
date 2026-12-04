import { SKILLS_DATA } from '../data/portfolio'
import { SectionHeader } from './SectionHeader'

export function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section">
      <SectionHeader
        label={SKILLS_DATA.label}
        headingLead={SKILLS_DATA.headingLead}
        headingEmphasis={SKILLS_DATA.headingEmphasis}
        className="portfolio-heading"
      />

      <div className="skills-grid">
        {SKILLS_DATA.groups.map((group) => (
          <article className="skill-group" key={group.title}>
            <h3 className="shine-target">{group.title}</h3>
            {group.items.map((item) => (
              <p key={item} className="shine-target">
                {item}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}
