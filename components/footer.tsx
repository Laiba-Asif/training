import Link from "next/link"
import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Leaders */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">About Leaders</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Empowering professionals and organizations with globally recognized qualifications and practical skills
              that drive growth and leadership.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/courses" className="text-white/80 hover:text-secondary transition-colors text-sm">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/corporate" className="text-white/80 hover:text-secondary transition-colors text-sm">
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/80 hover:text-secondary transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/80 hover:text-secondary transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Contact Info</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li>Building 56, E Ring Road</li>
              <li>Street 922, Doha, Qatar</li>
              <li className="pt-2">Phone: +974 4466 4321</li>
              <li>Email: info@leaders.qa</li>
              <li>Sun - Thu, 9 AM - 6 PM</li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-secondary">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/97444664321"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-secondary rounded-lg flex items-center justify-center transition-all hover:scale-110"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Leaders Training Centre. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
