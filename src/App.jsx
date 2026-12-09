import { HERO_DATA } from './data/portfolio'
import { useBackgroundMusic } from './hooks/useBackgroundMusic'
import { useMechanicalTick } from './hooks/useMechanicalTick'
import { Hero } from './components/Hero'
import { ShowcaseFrameSection } from './components/ShowcaseFrameSection'
import { IntroSection } from './components/IntroSection'
import { FocusStatement } from './components/FocusStatement'
import { AboutSection } from './components/AboutSection'
import { ExpertiseSection } from './components/ExpertiseSection'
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
        <ShowcaseFrameSection />
        <IntroSection />
        <FocusStatement />
        <AboutSection />
        <ExpertiseSection />
        <HighlightsSection />
        <ContactSection />
      </main>
    </>
  )
}

export default App
