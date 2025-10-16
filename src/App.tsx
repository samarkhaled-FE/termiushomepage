import Hero from './components/Hero'
import TrustBadges from './components/TrustBadges'
import Features from './components/Features'
import Terminal from './components/Terminal'
import Teams from './components/Teams'
import Multiplayer from './components/Multiplayer'
import Footer from './components/Footer'
import Faq from './components/Faq'
import CtaCard from './components/CtaCard'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0e27]">
      <Hero />
      <TrustBadges />
      <Features />
      <Terminal />
      <Teams />
      <Multiplayer />
  <CtaCard />
  <Faq />
      <Footer />
    </div>
  )
}

export default App
