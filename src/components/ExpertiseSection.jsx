import { PROJECTS_PORTFOLIO_DATA } from '../data/portfolio'
import { StoryModalSection } from './StoryModalSection'

export function ExpertiseSection() {
  return (
    <StoryModalSection
      id="projects-portfolio"
      variant="flat"
      data={PROJECTS_PORTFOLIO_DATA}
    />
  )
}
