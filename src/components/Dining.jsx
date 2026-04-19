import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ArrowRight } from 'lucide-react'

const diningTypes = [
  {
    title: 'Fine Dining',
    desc: 'Upscale sit-down restaurants serving cocktails, elevated cuisine, and full-service experiences.',
    count: '15+',
  },
  {
    title: 'Fast Casual',
    desc: 'High-quality, quick-serve concepts from national brands and local favorites.',
    count: '60+',
  },
  {
    title: 'Food Court',
    desc: 'Two expansive food courts with over 25 options each, anchoring the east and west wings.',
    count: '50+',
  },
  {
    title: 'Bars & Lounges',
    desc: 'Full-service bars, sports viewing lounges, and cocktail destinations for adult visitors.',
    count: '10+',
  },
]

const bgImages = [
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&q=80',
  'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&q=80',
  'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80',
]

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

export default function Dining() {
  const [ref, inView] = useInView()
  const [videoRef, videoInView] = useInView()

  return (
    <section id="dining" className="bg-moa-dark py-32 px-6 overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        {/* ── Header ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">03 — Dining & Lifestyle</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              50+ Restaurants.
              <br />
              <span className="text-gold-gradient italic">Zero Reasons</span>
              <br />
              To Leave.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-white/50 leading-relaxed">
              Food is not an amenity at Mall of America. It is a destination in itself. From
              celebrity chef concepts to beloved local institutions, our dining landscape drives
              dwell time, repeat visits, and premium revenue per visitor.
            </p>
            <div className="flex gap-12">
              <div>
                <div className="stat-number text-4xl text-gold-gradient">$47</div>
                <div className="text-white/40 text-xs mt-1">Avg F&B spend per visit</div>
              </div>
              <div>
                <div className="stat-number text-4xl text-gold-gradient">3.4h</div>
                <div className="text-white/40 text-xs mt-1">Average visitor dwell time</div>
              </div>
              <div>
                <div className="stat-number text-4xl text-gold-gradient">135+</div>
                <div className="text-white/40 text-xs mt-1">Dining options total</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Dining Type Cards ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {diningTypes.map((type, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative border border-white/5 overflow-hidden group card-hover h-64 flex flex-col justify-end"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundImage: `url('${bgImages[i]}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

              {/* Count badge */}
              <div className="stat-number text-4xl text-gold-500 absolute top-4 right-4 z-10">
                {type.count}
              </div>

              {/* Text */}
              <div className="relative z-10 p-7">
                <div className="text-white font-light text-xl mb-2">{type.title}</div>
                <div className="text-white/60 text-xs leading-relaxed">{type.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Video Banner ── */}
        <motion.div
          ref={videoRef}
          initial={{ opacity: 0, y: 40 }}
          animate={videoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden mt-4"
          style={{ height: '400px' }}
        >
          {/* MOA full tour — has great dining/lifestyle floor shots */}
          <VideoEmbed videoId="mcw3MleqrtE" start={30} title="Mall of America Dining & Lifestyle" />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/20 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 z-10 pointer-events-none" />

          {/* Left text overlay */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={videoInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute inset-0 z-20 flex flex-col justify-center px-10 md:px-16 max-w-2xl"
          >
            <div
              className="text-[10px] font-light tracking-[0.22em] uppercase mb-3"
              style={{ color: 'rgba(212,160,23,0.75)' }}
            >
              F&B Leasing Opportunity
            </div>
            <h3 className="font-display font-light text-white text-3xl md:text-5xl leading-tight mb-4">
              Join the Most Visited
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
                Restaurant Row
              </span>
              <br />
              in the Midwest
            </h3>
            <p className="text-white/45 text-sm font-light leading-relaxed mb-8 max-w-md">
              Over 40 million guests pass through our doors annually. Your restaurant
              doesn't just gain customers — it gains a platform.
            </p>
            <button
              onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold flex items-center gap-2 w-fit"
            >
              F&B Leasing Inquiry <ArrowRight size={13} />
            </button>
          </motion.div>

          {/* Right-side floating stat */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={videoInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute right-10 bottom-10 z-20 text-right hidden md:block"
          >
            <div
              className="font-display font-light text-5xl mb-1"
              style={{ color: '#D4A017' }}
            >
              $47
            </div>
            <div className="text-[10px] font-light tracking-[0.15em] uppercase text-white/35">
              Avg F&B spend
              <br />
              per visitor
            </div>
          </motion.div>

          {/* Top-right corner tag */}
          <div
            className="absolute top-6 right-8 z-20 text-[9px] font-light tracking-[0.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            Dining & Lifestyle · MOA
          </div>
        </motion.div>

      </div>
    </section>
  )
}