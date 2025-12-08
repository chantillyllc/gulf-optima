
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#1a2938]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">GET STARTED</h2>
          <div className="h-1 w-20 bg-linear-to-r from-gold-10 to-gold-20 mx-auto" />
          <p className="text-lg text-white/90 mt-6 max-w-3xl mx-auto">
            Contact us to explore how GULF OPTIMA LTD can support your business growth and success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-gold-10 to-gold-20 flex items-center justify-center mb-4">
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Address</h3>
                <p className="text-white/80 leading-relaxed text-sm">
                  Level 4, SBI Tower
                  <br />
                  Cybercity, Ebene
                  <br />
                  Republic of Mauritius
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-gold-10 to-gold-20 flex items-center justify-center mb-4">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Email</h3>
                <a
                  href="mailto:infor@gulfoptima.com"
                  className="text-white/80 hover:text-gold-10 transition-colors break-all"
                >
                  info@gulfoptima.com
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-gold-10 to-gold-20 flex items-center justify-center mb-4">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">Office Hours</h3>
                <p className="text-white/80 leading-relaxed text-sm">
                  Monday – Friday
                  <br />
                  9:00 AM - 5:00 PM
                  <br />
                  (GMT+4)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
