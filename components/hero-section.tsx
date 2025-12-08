
const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-[85vh] lg:min-h-[80vh] flex items-center pt-16">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/img-2.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center top",
        }}
      >
        <div className="absolute inset-0 bg-blue-gray/85" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
            OUR STORY
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-6 leading-relaxed">
            GULF OPTIMA LTD is a dynamic management consultancy firm dedicated to empowering businesses to thrive in
            today's fast-paced global market.
          </p>
          <p className="text-lg sm:text-xl text-white/90 leading-relaxed">
            Established as a Mauritius Authorised Company in December of 2025 with offices at Level 4, SBI Tower,
            Cybercity, Ebene, Republic of Mauritius.
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
