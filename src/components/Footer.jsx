import { motion } from 'framer-motion'
import logo from '../assets/logo.png'

const links = {
  'Leasing': ['Luxury Flagship', 'Standard Retail', 'Food & Beverage', 'Pop-Up & Flex'],
  'Events': ['Corporate Events', 'Concerts & Live', 'Brand Activations', 'Trade Shows'],
  'Sponsorship': ['Presenting Partner', 'Premier Sponsor', 'Event Partner', 'Custom Programs'],
  'Property': ['About MOA', 'Visitor Info', 'Press & Media', 'Careers'],
}

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-moa-darker border-t border-white/5 px-6 py-16">
      <div className="max-w-screen-xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 flex items-center justify-center">
                <img src={logo} alt="MOA Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-white font-display text-base tracking-widest uppercase">MOA</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              America's greatest destination. 40M visitors. One extraordinary platform.
            </p>
            <button onClick={() => scrollTo('contact')} className="btn-gold text-xs py-2.5 px-5 font-semibold">
              Partner With Us
            </button>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <div className="section-label text-xs text-white/60 mb-4">{category}</div>
              <ul className="space-y-2.5">
                {items.map(item => (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo(category.toLowerCase())}
                      className="text-white/60 text-sm hover:text-white/90 transition-colors animated-underline"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="gold-line mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/50 text-xs">
            © 2026 Mall of America. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Use', 'Accessibility'].map(item => (
              <button key={item} className="text-white/50 text-xs hover:text-white/80 transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
