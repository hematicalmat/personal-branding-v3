import { CONTACT_DATA } from '../data/portfolio'
import { StoryModalSection } from './StoryModalSection'

export function ContactSection() {
  return (
    <StoryModalSection
      id="contact"
      variant="surface"
      data={CONTACT_DATA}
    />
  )
}
