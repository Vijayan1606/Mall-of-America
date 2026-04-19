import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Check, ArrowRight } from 'lucide-react'

const tiers = [
  {
    name: 'Presenting Partner',
    level: 'Tier 1',
    color: '#d4a017',
    features: [
      'Category exclusivity across the property',
      'Naming rights on a venue or experience',
      'Year-round co-branded programming',
      'Premium digital display network access',
      'Dedicated brand activation zones',
      'MOA marketing integration (email, social, app)',
      'Executive relationship & custom reporting',
    ]
  },
  {
    name: 'Premier Sponsor',
    level: 'Tier 2',
    color: '#c8102e',
    features: [
      'Seasonal activation rights (2x/year)',
      'Shared category with limited conflicts',
      'Digital display network integration',
      'Co-branded event programming',
      'Social media partnership campaigns',
      'On-site sampling rights',
    ]
  },
  {
    name: 'Event Partner',
    level: 'Tier 3',
    color: '#a0a0a0',
    features: [
      'Event-specific branding and signage',
      'Targeted sampling and engagement',
      'Social content creation support',
      'Email blast to targeted segment',
    ]
  },
]

const audienceData = [
  { label: 'Median HHI', value: '$85K+' },
  { label: 'Millennial / Gen Z', value: '58%' },
  { label: 'Female Visitors', value: '62%' },
  { label: 'Parents with Kids', value: '41%' },
  { label: 'Out-of-State Visitors', value: '30%' },
  { label: 'International', value: '8%' },
]

export default function Sponsorship() {
  const [ref, inView] = useInView()

  return (
    <section id="sponsorship" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">06 — Sponsorship & Partnerships</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight mb-6">
              Reach 40 Million<br />
              <span className="text-gold-gradient italic">Engaged Consumers</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto leading-relaxed">
              Partner with the most visited destination in America. MOA's sponsorship platform connects brands with a diverse, high-intent audience across physical space, digital channels, and live events.
            </p>
          </motion.div>
        </div>

        {/* Audience data */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-px bg-white/5 mb-16"
        >
          {audienceData.map((d, i) => (
            <div key={i} className="bg-black p-6 text-center">
              <div className="stat-number text-3xl text-gold-gradient mb-2">{d.value}</div>
              <div className="text-white/30 text-[0.6rem] leading-tight">{d.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Partnership tiers */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border p-8 card-hover relative overflow-hidden"
              style={{ borderColor: `${tier.color}30` }}
            >
              {i === 0 && (
                <div className="absolute top-0 right-0 bg-gold-500 text-black text-[0.55rem] font-mono px-3 py-1 font-medium tracking-widest uppercase">
                  Most Popular
                </div>
              )}
              <div className="section-label mb-1" style={{ color: tier.color }}>{tier.level}</div>
              <h3 className="font-display text-2xl font-light text-white mb-6">{tier.name}</h3>
              <div className="space-y-3">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check size={12} className="mt-0.5 flex-shrink-0" style={{ color: tier.color }} />
                    <span className="text-white/50 text-xs leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="mt-8 w-full py-3 text-xs tracking-widest uppercase font-light border transition-all duration-300 hover:bg-white hover:text-black"
                style={{ borderColor: `${tier.color}60`, color: tier.color }}
              >
                Inquire
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border border-gold-500/20 p-10 text-center"
        >
          <div className="section-label mb-4">Custom Partnerships Available</div>
          <h3 className="font-display text-4xl font-light text-white mb-4">
            Every great partnership starts with a conversation.
          </h3>
          <p className="text-white/40 text-sm mb-8">Our team works with brands of all sizes to design bespoke activation programs tailored to your audience and objectives.</p>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold">
            Talk to Our Partnership Team <ArrowRight size={14} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
