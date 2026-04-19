import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Calendar, Music, Mic2, Building2, ArrowRight } from 'lucide-react'

const eventTypes = [
  {
    icon: Music,
    title: 'Concerts & Live Music',
    desc: 'From emerging artists to platinum acts, MOA\'s event spaces host live music that reaches audiences of 1,000 to 12,000.',
    capacity: 'Up to 12,000'
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    desc: 'Product launches, shareholder meetings, team events, and corporate activations with built-in captive audience foot traffic.',
    capacity: 'Up to 5,000'
  },
  {
    icon: Mic2,
    title: 'Brand Activations',
    desc: 'Pop-up experiences, immersive installations, sampling campaigns, and celebrity meet-and-greets in high-traffic zones.',
    capacity: 'Flexible'
  },
  {
    icon: Calendar,
    title: 'Trade Shows & Expos',
    desc: 'Convention-grade event infrastructure with dedicated load-in areas, breakout rooms, and tech-forward A/V capabilities.',
    capacity: '200,000 sq ft'
  },
]

const highlights = [
  { event: 'Super Bowl Live Fan Activation', year: '2018', draw: '1.2M visitors' },
  { event: 'FIFA World Cup Trophy Tour', year: '2022', draw: '80K attendees' },
  { event: 'Taylor Swift Fan Event', year: '2023', draw: 'Sold out in 4 mins' },
  { event: 'Kia x NFL Draft Experience', year: '2023', draw: '250K+ visitors' },
  { event: 'BTS ARMY Pop-Up', year: '2022', draw: 'Global media coverage' },
  { event: 'Nike Air Max Day', year: '2024', draw: '45K event visitors' },
]

export default function Events() {
  const [ref, inView] = useInView()

  return (
    <section id="events" className="bg-moa-dark py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">05 — Events & Platform</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              A Global Stage.<br />
              <span className="text-gold-gradient italic">40 Million</span><br />
              In the Audience.
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              Mall of America is not just a place to shop — it is a platform. Brands, artists, leagues, and media companies use MOA as a launchpad that generates national press, social reach, and direct consumer engagement that no traditional venue can match.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-white/5 p-4">
                <div className="stat-number text-3xl text-gold-gradient">400+</div>
                <div className="text-white/40 text-xs mt-1">Events hosted annually</div>
              </div>
              <div className="border border-white/5 p-4">
                <div className="stat-number text-3xl text-gold-gradient">$800M</div>
                <div className="text-white/40 text-xs mt-1">Estimated annual media value</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Event type cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {eventTypes.map((type, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="border border-white/5 p-7 card-hover group"
            >
              <type.icon size={20} className="text-gold-500 mb-5" />
              <h3 className="text-white font-light text-sm mb-3">{type.title}</h3>
              <p className="text-white/35 text-xs leading-relaxed mb-4">{type.desc}</p>
              <div className="text-gold-500 text-xs font-mono">{type.capacity}</div>
            </motion.div>
          ))}
        </div>

        {/* Highlight events */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="section-label mb-8 text-center">Past Event Highlights</div>
          <div className="grid md:grid-cols-2 gap-px bg-white/5">
            {highlights.map((h, i) => (
              <div key={i} className="bg-moa-dark p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                <div>
                  <div className="text-white font-light text-sm">{h.event}</div>
                  <div className="text-white/30 text-xs mt-1">{h.year}</div>
                </div>
                <div className="text-gold-400 text-xs font-mono text-right">{h.draw}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Video/CTA block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative h-80 overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1400&q=80"
            alt="Events"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="absolute inset-0 flex items-center justify-center text-center p-8">
            <div>
              <div className="section-label mb-4">Book Your Event</div>
              <h3 className="font-display text-5xl font-light text-white mb-6">
                The Stage Is Ready.<br />
                <span className="text-gold-gradient italic">Are You?</span>
              </h3>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="btn-red">
                Book a Venue Walk-Through <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
