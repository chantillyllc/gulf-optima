import { Card, CardContent } from "@/components/ui/card"
import { Globe, Users, Briefcase, TrendingUp, Award } from "lucide-react"

const benefits = [
  {
    icon: Globe,
    title: "Global network and local expertise",
  },
  {
    icon: Users,
    title: "Tailored solutions for your business needs",
  },
  {
    icon: Briefcase,
    title: "Comprehensive services for seamless expansion",
  },
  {
    icon: TrendingUp,
    title: "Expert guidance every step of the way",
  },
  {
    icon: Award,
    title: "Commitment to delivering exceptional results",
  },
]

const WhyPartnerSection = () => {
  return (
    <section className="py-16 lg:py-24 bg-blue-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">WHY PARTNER WITH US?</h2>
          <div className="h-1 w-20 bg-linear-to-r from-gold-10 to-gold-20 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card
                key={index}
                className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all hover:scale-105"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-linear-to-br from-gold-10 to-gold-20 flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white leading-relaxed">{benefit.title}</h3>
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

export default WhyPartnerSection
