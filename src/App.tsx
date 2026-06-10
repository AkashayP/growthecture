import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Hero } from './sections/Hero'
import { StatsStrip } from './sections/StatsStrip'
import { Services } from './sections/Services'
import { Clients } from './sections/Clients'
import { WhyUs } from './sections/WhyUs'
import { HowWeWork } from './sections/HowWeWork'
import { CaseStudies } from './sections/CaseStudies'
import { Testimonials } from './sections/Testimonials'
import { CTA } from './sections/CTA'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsStrip />
        <Services />
        <Clients />
        <WhyUs />
        <HowWeWork />
        <CaseStudies />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App
