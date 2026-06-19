import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import CompanionSection from '../components/landing/CompanionSection'
import KeyFeatures from '../components/landing/KeyFeatures'
import FAQ from '../components/landing/FAQ'
import Newsletter from '../components/landing/Newsletter'
import Footer from '../components/landing/Footer'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-lavender-50">
      <Navbar />
      <main>
        <Hero />
        <CompanionSection />
        <KeyFeatures />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
