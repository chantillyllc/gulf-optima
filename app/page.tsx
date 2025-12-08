import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import ExpertiseSection from "@/components/expertise-section"
import WhyPartnerSection from "@/components/why-partner-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"

const Home = () => {
  return (
  <>
    <Navbar />
    <main className="flex-1">
      <HeroSection />
      <ExpertiseSection />
      <WhyPartnerSection />
      <ContactSection />
    </main>
    <Footer />
  </>
  )
}

export default Home
