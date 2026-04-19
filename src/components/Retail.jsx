import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ArrowRight } from 'lucide-react'

const categories = [
  { label: 'Luxury & Premium', count: '60+', color: '#d4a017' },
  { label: 'Fashion & Apparel', count: '120+', color: '#c8102e' },
  { label: 'Beauty & Wellness', count: '40+', color: '#a0a0a0' },
  { label: 'Electronics & Tech', count: '25+', color: '#4a9eff' },
  { label: 'Home & Lifestyle', count: '35+', color: '#7ec8a0' },
  { label: 'Specialty & Unique', count: '80+', color: '#d4a017' },
]

const anchors = [
  'Nordstrom', 'Bloomingdale\'s', 'Macy\'s', 'Sears', 'H&M', 'Zara',
  'Apple', 'Microsoft', 'Coach', 'Michael Kors', 'Tiffany & Co.', 'Lego',
  'Nike', 'Adidas', 'Lululemon', 'Sephora', 'Tesla', 'Aesop'
]

export default function Retail() {
  const [ref, inView] = useInView()

  return (
    <section id="retail" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* Diagonal accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">02 — Retail</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              Where America<br />
              <span className="text-gold-gradient italic">Shops First</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              A curated ecosystem of over 520 stores spanning every category and price point. From global luxury flagships to exclusive pop-up activations, MOA's retail environment is the most powerful in the country.
            </p>
            <button onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold flex items-center gap-2">
              View Leasing Opportunities <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* Category bars */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-20">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-white/5 p-6 group hover:border-white/10 transition-colors"
            >
              <div className="stat-number text-4xl mb-2" style={{ color: cat.color }}>{cat.count}</div>
              <div className="text-white/50 text-xs font-light">{cat.label}</div>
              <div className="h-px mt-4 transition-all duration-500" style={{ background: `linear-gradient(90deg, ${cat.color}40, transparent)`, width: inView ? '100%' : '0%' }} />
            </motion.div>
          ))}
        </div>

        {/* Anchor tenants marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-6"
        >
          <div className="section-label mb-6 text-center">Featured Tenants</div>
          <div className="overflow-hidden border-t border-b border-white/5 py-5">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...anchors, ...anchors].map((brand, i) => (
                <span key={i} className="inline-block mx-8 text-white/25 font-display text-xl font-light hover:text-gold-400 transition-colors cursor-default">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Retail environment visual */}
        <div className="grid md:grid-cols-3 gap-4 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="md:col-span-2 relative h-80 overflow-hidden group"
          >
            <img
              src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&q=80"
              alt="Retail Interior"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <div className="text-white font-display text-2xl font-light">World-Class Retail Environment</div>
              <div className="text-white/50 text-xs mt-1">4 levels · Central atrium · Themed wings</div>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="bg-moa-red flex-1 p-6 flex flex-col justify-between"
            >
              <div className="section-label text-white/70">Luxury Wing</div>
              <div>
                <div className="font-display text-3xl font-light text-white mb-2">Level 3 North</div>
                <div className="text-white/60 text-xs leading-relaxed">Dedicated luxury corridor with premium finishes, private client services, and curated tenant mix.</div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="border border-gold-500/20 flex-1 p-6 flex flex-col justify-between hover:border-gold-500/50 transition-colors"
            >
              <div className="section-label">Pop-Up Ready</div>
              <div>
                <div className="font-display text-3xl font-light text-gold-gradient mb-2">30+ Flex Spaces</div>
                <div className="text-white/40 text-xs leading-relaxed">Turnkey pop-up locations ranging from 200 to 5,000 sq ft. Available monthly or seasonally.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}