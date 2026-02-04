import Link from "next/link";
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Innovate
              </span>
            </h3>
            <p className="text-gray-400 mb-4">
              Transforming businesses through innovative digital solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Github size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-purple-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Web Development</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Mobile Apps</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Cloud Solutions</li>
              <li className="hover:text-purple-400 transition-colors cursor-pointer">Consulting</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <Mail size={16} />
                <span>hello@innovate.com</span>
              </li>
              <li className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <Phone size={16} />
                <span>+91 9796989960</span>
              </li>
              <li className="flex items-center gap-2 hover:text-purple-400 transition-colors">
                <MapPin size={16} />
                <span>Kolaba , Mumbai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Innovate Solutions. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
