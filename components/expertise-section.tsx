import { Building2, ShieldCheck, CheckCircle2, Briefcase } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Briefcase,
    title: "Management Consultancy",
    description:
      "Our team of experts provides comprehensive market research, expert guidance, and tailored solutions to drive growth and success.",
    features: [
      "Business introductions and negotiations",
      "Expert guidance on projects, partnerships, and business strategies",
      "In-depth market analysis and insights",
      "Jurisdiction Advisory",
      "Identifying potential partners, projects, and opportunities",
    ],
    image: "/img-0.webp",
  },
  {
    icon: Building2,
    title: "Business Setup and Licensing",
    description:
      "We provide comprehensive company formation services to help you establish your business presence across multiple jurisdictions.",
    features: [
      "Onshore and offshore company formation and registrations",
      "Limited Liability Company (LLC)",
      "Provision of company secretarial and management services",
    ],
    image: "/company-formation-business-world-map-professional.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Regulatory Compliance and Support",
    description:
      "Our team of professionals keep abreast of the laws and regulations to guarantee continuing legal compliance in each jurisdiction.",
    features: [
      "Regulatory compliance and expertise",
      "License renewals and compliance services",
      "Establishment card and visa renewals",
    ],
    image: "/img-1.webp",
  },
]

const industries = [
  "IT and Technology",
  "Building and Construction",
  "FMCG Trading",
  "Property Investments",
  "Shipping and Logistics",
]

const ExpertiseSection = () => {
  return (
    <section id="services" className="py-16 lg:py-24 bg-linear-to-b from-blue-gray to-[#1a2938]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">OUR EXPERTISE</h2>
          <div className="h-1 w-20 bg-linear-to-r from-gold-10 to-gold-20" />
          <p className="text-lg text-white/90 mt-6 mb-4 leading-relaxed max-w-4xl">
            Our team of experts provides comprehensive market research, expert guidance, and tailored solutions to drive
            growth and success across multiple industries, including:
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {industries.map((industry, idx) => (
            <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/80 text-sm">
              {industry}
            </span>
            ))}
          </div>
          <p className="text-white/80 leading-relaxed max-w-4xl">
            We understand that every business is unique, and we take a personalized approach to understand your specific
            needs and goals. Our expertise and network enable us to provide innovative solutions that help you navigate
            complex markets and achieve success.
          </p>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-8">
          Comprehensive Services for Seamless Expansion
        </h3>

        <div className="space-y-16">
          {services.map((service, index) => {
          const Icon = service.icon
          const isEven = index % 2 === 0

          return (
          <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm overflow-hidden py-0">
            <CardContent className="p-0">
              <div className={`grid lg:grid-cols-2 gap-8 ${isEven ? "" : "lg:grid-flow-dense" }`}>
                {/* Image */}
                <div className={`relative h-64 lg:h-auto ${isEven ? "" : "lg:col-start-2" }`}>
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${service.image}')`
                    }}>
                    <div className="absolute inset-0 bg-linear-to-r from-blue-gray/80 to-transparent" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-12 lg:py-16 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-lg bg-linear-to-br from-gold-10 to-gold-20 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-white text-balance">{service.title}</h3>
                  </div>

                  <p className="text-white/80 mb-6 leading-relaxed">{service.description}</p>

                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-gold-10 shrink-0 mt-0.5" />
                      <span className="text-white/90">{feature}</span>
                    </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
          )
          })}
        </div>
      </div>
    </section>
  )
}

export default ExpertiseSection
