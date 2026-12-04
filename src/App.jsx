import { HERO_DATA } from './data/portfolio'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useMechanicalTick } from './hooks/useMechanicalTick'
import { IntroSection } from './components/IntroSection'
import { Hero } from './components/Hero'
import { FocusStatement } from './components/FocusStatement'
import { AboutSection } from './components/AboutSection'
import { ExpertiseSection } from './components/ExpertiseSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { HighlightsSection } from './components/HighlightsSection'
import { ContactSection } from './components/ContactSection'

export function App() {
  const { audioRef, isPlaying, toggleMusic } = useBackgroundMusic(0.35)
  const tickControls = useMechanicalTick(false)

  return (
    <>
      <audio
        ref={audioRef}
        src={HERO_DATA.audioSrc}
        loop
        preload="auto"
      />

      <main>
        <Hero
          isMusicPlaying={isPlaying}
          onToggleMusic={toggleMusic}
          tickControls={tickControls}
        />
        <IntroSection />
        <FocusStatement />
        <AboutSection />
        <ExpertiseSection />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <HighlightsSection />
        <ContactSection />
      </main>
    </>
  )
}

export default App
