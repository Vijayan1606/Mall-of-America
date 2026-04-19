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
  "Nordstrom", "Bloomingdale's", "Macy's", "Sears", "H&M", "Zara",
  "Apple", "Microsoft", "Coach", "Michael Kors", "Tiffany & Co.", "Lego",
  "Nike", "Adidas", "Lululemon", "Sephora", "Tesla", "Aesop",
]

// Reusable YouTube embed — muted autoplay loop, no controls
function VideoEmbed({ videoId, start = 0, title = '' }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&start=${start}&vq=hd720&hd=1`}
        title={title}
        allow="autoplay; encrypted-media"
        allowFullScreen
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '160%',
          height: '160%',
          minWidth: '100%',
          minHeight: '100%',
          pointerEvents: 'none',
          border: 'none',
        }}
      />
    </div>
  )
}

export default function Retail() {
  const [ref, inView] = useInView()
  const [videoRef, videoInView] = useInView()

  return (
    <section id="retail" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* Diagonal accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-screen-xl mx-auto">

        {/* ── Header ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">02 — Retail</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              Where America
              <br />
              <span className="text-gold-gradient italic">Shops First</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              A curated ecosystem of over 520 stores spanning every category and price point.
              From global luxury flagships to exclusive pop-up activations, MOA's retail
              environment is the most powerful in the country.
            </p>
            <button
              onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold flex items-center gap-2"
            >
              View Leasing Opportunities <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>

        {/* ── Category Bars ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-20">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="border border-white/5 p-6 group hover:border-white/10 transition-colors"
            >
              <div className="stat-number text-4xl mb-2" style={{ color: cat.color }}>
                {cat.count}
              </div>
              <div className="text-white/50 text-xs font-light">{cat.label}</div>
              <div
                className="h-px mt-4 transition-all duration-700"
                style={{
                  background: `linear-gradient(90deg, ${cat.color}60, transparent)`,
                  width: inView ? '100%' : '0%',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* ── Tenant Marquee ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <div className="section-label mb-6 text-center">Featured Tenants</div>
          <div className="overflow-hidden border-t border-b border-white/5 py-5">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...anchors, ...anchors].map((brand, i) => (
                <span
                  key={i}
                  className="inline-block mx-8 text-white/25 font-display text-xl font-light hover:text-gold-400 transition-colors cursor-default"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Full-Width Video Banner ── */}
        <motion.div
          ref={videoRef}
          initial={{ opacity: 0, y: 40 }}
          animate={videoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden mb-4"
          style={{ height: '380px' }}
        >
          {/* "Why You MUST VISIT Mall of America" — shows shopping floors, retail energy */}
          <VideoEmbed videoId="mcw3MleqrtE" start={10} title="Mall of America Retail Tour" />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-black/20 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 z-10 pointer-events-none" />

          {/* Text overlay */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={videoInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-16 max-w-xl"
          >
            <div
              className="text-[10px] font-light tracking-[0.22em] uppercase mb-3"
              style={{ color: 'rgba(212,160,23,0.75)' }}
            >
              520+ Stores · 4 Levels
            </div>
            <h3 className="font-display font-light text-white text-3xl md:text-4xl leading-tight mb-4">
              The Retail
              <br />
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg,#D4A017,#F5C842,#B8860B)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Environment
              </span>
            </h3>
            <p className="text-white/45 text-sm font-light leading-relaxed mb-7">
              Four levels of curated retail spanning luxury flagships, global brands,
              and exclusive pop-up activations — all under one iconic roof.
            </p>
            <button
              onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold flex items-center gap-2 w-fit"
            >
              Explore Leasing <ArrowRight size={13} />
            </button>
          </motion.div>

          {/* Top-right tag */}
          <div
            className="absolute top-6 right-8 z-20 text-[9px] font-light tracking-[0.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            World-Class Retail · Est. 1992
          </div>
        </motion.div>

        {/* ── Bottom Cards ── */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">

          {/* Luxury Wing card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-moa-red p-8 flex flex-col justify-between min-h-[180px]"
          >
            <div className="section-label text-white/70">Luxury Wing</div>
            <div>
              <div className="font-display text-3xl font-light text-white mb-2">Level 3 North</div>
              <div className="text-white/60 text-xs leading-relaxed">
                Dedicated luxury corridor with premium finishes, private client services,
                and curated tenant mix.
              </div>
            </div>
          </motion.div>

          {/* Pop-Up card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="border border-gold-500/20 p-8 flex flex-col justify-between min-h-[180px] hover:border-gold-500/50 transition-colors"
          >
            <div className="section-label">Pop-Up Ready</div>
            <div>
              <div className="font-display text-3xl font-light text-gold-gradient mb-2">30+ Flex Spaces</div>
              <div className="text-white/40 text-xs leading-relaxed">
                Turnkey pop-up locations ranging from 200 to 5,000 sq ft.
                Available monthly or seasonally.
              </div>
            </div>
          </motion.div>

          {/* Stat card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="border border-white/5 p-8 flex flex-col justify-between min-h-[180px] hover:border-white/10 transition-colors"
          >
            <div className="section-label">Sales Performance</div>
            <div>
              <div className="font-display text-3xl font-light text-white mb-2">
                2–4×
                <span className="text-base ml-2 text-white/40 font-sans font-light">
                  national avg
                </span>
              </div>
              <div className="text-white/40 text-xs leading-relaxed">
                Anchor tenants consistently report 2–4× their national average
                store performance at Mall of America.
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}