import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Zap } from 'lucide-react'
import nick from '../assets/nick.png'

const attractions = [
  {
    name: 'Nickelodeon Universe',
    desc: 'The largest indoor amusement park in the United States. 7 acres. 27 rides. Full roller coasters. All indoors, all year.',
    stat: '7 Acres',
    img: nick
  },
  {
    name: 'SEA LIFE Minnesota',
    desc: 'An immersive underwater experience with sharks, rays, jellyfish, and 10,000+ sea creatures in a 300-foot ocean tunnel.',
    stat: '10K+ Sea Creatures',
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80'
  },
  {
    name: 'FlyOver America',
    desc: 'A cinematic flying ride experience that takes visitors soaring over American landmarks. A perennial top-rated attraction.',
    stat: '300° Immersive',
    img: 'https://images.unsplash.com/photo-1521747116042-5a810fda9664?w=800&q=80'
  },
  {
    name: 'Mini Golf + More',
    desc: 'Themed mini golf, escape rooms, virtual reality, axe throwing, and a full entertainment zone for all ages.',
    stat: '15+ Experiences',
    img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80'
  },
]

export default function Entertainment() {
  const [ref, inView] = useInView()

  return (
    <section id="entertainment" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-moa-red/5 blur-[120px]" />
      </div>

      <div className="max-w-screen-xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">04 — Attractions & Entertainment</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              A Theme Park<br />
              <span className="text-gold-gradient italic">Inside a Mall</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              No other shopping destination in America can offer what MOA's entertainment ecosystem delivers — the kind of experiences that create loyalty, extend dwell time, and turn a shopping trip into a full-day destination event.
            </p>
            <div className="flex items-center gap-3 text-gold-400">
              <Zap size={14} />
              <span className="text-xs font-light tracking-widest uppercase">The Only Mall in America with a Full Indoor Theme Park</span>
            </div>
          </motion.div>
        </div>

        {/* Attractions grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {attractions.map((att, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="relative h-72 overflow-hidden group"
            >
              <img
                src={att.img}
                alt={att.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute top-4 right-4">
                <div className="bg-gold-500 text-black text-xs font-mono px-3 py-1 font-medium">{att.stat}</div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-2xl font-light text-white mb-2">{att.name}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{att.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border border-white/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <div className="section-label mb-2">Brand Activation Opportunity</div>
            <h3 className="font-display text-3xl font-light text-white">
              Your Brand, Surrounded by <span className="text-gold-gradient">America's Most Engaged Visitors</span>
            </h3>
          </div>
          <button onClick={() => document.getElementById('sponsorship')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold whitespace-nowrap">
            Explore Partnerships
          </button>
        </motion.div>
      </div>
    </section>
  )
}
