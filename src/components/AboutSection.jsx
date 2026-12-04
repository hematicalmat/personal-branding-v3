import { ISLAMIC_FINANCE_DATA } from '../data/portfolio'
import { StoryModalSection } from './StoryModalSection'

export function AboutSection() {
  return (
    <StoryModalSection
      id="islamic-finance"
      variant="surface"
      data={ISLAMIC_FINANCE_DATA}
    />
  )
}
