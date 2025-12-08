import Link from "next/link"
import Image from "next/image"
import { Mail, MapPin, Clock } from "lucide-react"

const Footer = () => {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="bg-dark-blue-gray border-t border-white/10">
      <div className="gp_container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <Image src="/logo.png" alt="Gulf Optima Ltd" width={180} height={50} className="h-14 w-auto" />
            <p className="text-white/60 text-sm leading-relaxed">
              A dynamic management consultancy firm dedicated to empowering businesses to thrive in today's fast-paced
              global market.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#home" className="text-white/60 hover:text-gold transition-colors text-sm">
                Home
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-white/60 hover:text-gold transition-colors text-sm">
                Services
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-white/60 hover:text-gold transition-colors text-sm">
                Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-white/60 text-sm">Management Consultancy</li>
              <li className="text-white/60 text-sm">Business Setup & Licensing</li>
              <li className="text-white/60 text-sm">Regulatory Compliance</li>
              <li className="text-white/60 text-sm">Jurisdiction Advisory</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <Mail className="h-4 w-4 mt-0.5 text-gold-10 shrink-0" />
                <span>info@gulfoptima.com</span>
              </li>
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 text-gold-10 shrink-0" />
                <span>Level 4, SBI Tower, Cybercity, Ebene, Republic of Mauritius</span>
              </li>
              <li className="flex items-start gap-2 text-white/60 text-sm">
                <Clock className="h-4 w-4 mt-0.5 text-gold-10 shrink-0" />
                <span>Mon-Fri: 9:00 AM - 5:00 PM (GMT+4)</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              &copy; {currentYear} Gulf Optima Ltd. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-white/60 hover:text-gold transition-colors text-sm">
              Privacy Policy
              </Link>
              <Link href="#" className="text-white/60 hover:text-gold transition-colors text-sm">
              Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
