import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ArrowRight, Star } from 'lucide-react'

const leasingPaths = [
  {
    type: 'Luxury Flagship',
    sqft: '2,000 – 15,000 sq ft',
    desc: 'Premium Level 3 North positioning. Dedicated luxury corridor with private client services and curated adjacencies.',
    highlights: ['Category-exclusive zoning', 'Custom build-out support', 'Private VIP entrance option', 'Concierge integration'],
    cta: 'Luxury Leasing',
    accent: '#d4a017'
  },
  {
    type: 'Standard Retail',
    sqft: '500 – 5,000 sq ft',
    desc: 'High-traffic inline and endcap locations across all four levels. Consistent foot traffic, proven sales performance.',
    highlights: ['Multiple level options', 'Strong anchor adjacency', 'Proven category performance', 'Tenant support programs'],
    cta: 'Retail Leasing',
    accent: '#ffffff'
  },
  {
    type: 'Food & Beverage',
    sqft: '300 – 3,000 sq ft',
    desc: 'Food court, inline, and restaurant-format spaces. Captive audience of 40M+ visitors with $47 average F&B spend.',
    highlights: ['Food court & inline options', 'Restaurant-format locations', 'High dwell-time zones', 'Delivery-ready infrastructure'],
    cta: 'F&B Leasing',
    accent: '#c8102e'
  },
  {
    type: 'Pop-Up & Flex',
    sqft: '100 – 2,000 sq ft',
    desc: 'Short-term, high-impact retail. Monthly to seasonal availability. Perfect for launches, drops, and test-and-learn.',
    highlights: ['Monthly or seasonal terms', 'Turnkey ready spaces', 'High-visibility locations', 'Flexible build-out'],
    cta: 'Pop-Up Inquiry',
    accent: '#7ec8a0'
  },
]

export default function Leasing() {
  const [ref, inView] = useInView()

  return (
    <section id="leasing" className="bg-moa-dark py-32 px-6 overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">07 — Leasing</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              Find Your<br />
              <span className="text-gold-gradient italic">Perfect Space</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-8">
              From luxury flagships to pop-up activations, Mall of America offers leasing opportunities across every format and category. Our team works with new and established brands to find the right footprint, the right location, and the right terms.
            </p>
            <div className="flex gap-8">
              {[
                { num: '520+', label: 'Current Tenants' },
                { num: '98%', label: 'Historical Occupancy' },
                { num: '2–4x', label: 'National Sales Avg' },
              ].map((s, i) => (
                <div key={i}>
                  <div className="stat-number text-3xl text-gold-gradient">{s.num}</div>
                  <div className="text-white/30 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Leasing paths */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {leasingPaths.map((path, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-white/5 p-8 card-hover group relative overflow-hidden"
            >
              <div
                className="absolute top-0 left-0 w-1 h-full transition-all duration-500 group-hover:h-full"
                style={{ background: path.accent }}
              />
              <div className="pl-4">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="section-label mb-1" style={{ color: path.accent }}>{path.sqft}</div>
                    <h3 className="font-display text-2xl font-light text-white">{path.type}</h3>
                  </div>
                </div>
                <p className="text-white/40 text-xs leading-relaxed mb-6">{path.desc}</p>
                <div className="space-y-2 mb-8">
                  {path.highlights.map((h, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full" style={{ background: path.accent }} />
                      <span className="text-white/40 text-xs">{h}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 text-xs tracking-widest uppercase font-light transition-colors"
                  style={{ color: path.accent }}
                >
                  {path.cta} <ArrowRight size={12} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border border-gold-500/10 p-8 bg-white/[0.02]"
        >
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-gold-500 fill-gold-500" />)}
          </div>
          <blockquote className="font-display text-2xl font-light text-white italic mb-4">
            "Opening at Mall of America was the single highest-performing new store launch in our brand's history. The foot traffic, the demographics, and the energy of the property are unlike anything else."
          </blockquote>
          <div className="text-white/30 text-xs">— VP of Retail, Global Fashion Brand</div>
        </motion.div>
      </div>
    </section>
  )
}
