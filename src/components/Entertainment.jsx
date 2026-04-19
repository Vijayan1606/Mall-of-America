import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Zap, ArrowRight } from 'lucide-react'
import nick from '../assets/nick.png'

const attractions = [
  {
    name: 'Nickelodeon Universe',
    desc: 'The largest indoor amusement park in the United States. 7 acres. 27 rides. Full roller coasters. All indoors, all year.',
    stat: '7 Acres',
    img: nick,
  },
  {
    name: 'SEA LIFE Minnesota',
    desc: 'An immersive underwater experience with sharks, rays, jellyfish, and 10,000+ sea creatures in a 300-foot ocean tunnel.',
    stat: '10K+ Sea Creatures',
    img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
  },
  {
    name: 'FlyOver America',
    desc: 'A cinematic flying ride experience that takes visitors soaring over American landmarks. A perennial top-rated attraction.',
    stat: '300° Immersive',
    img: 'https://images.unsplash.com/photo-1521747116042-5a810fda9664?w=800&q=80',
  },
  {
    name: 'Mini Golf + More',
    desc: 'Themed mini golf, escape rooms, virtual reality, axe throwing, and a full entertainment zone for all ages.',
    stat: '15+ Experiences',
    img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80',
  },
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

export default function Entertainment() {
  const [ref, inView] = useInView()
  const [videoRef, videoInView] = useInView()

  return (
    <section id="entertainment" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* Radial red glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-moa-red/5 blur-[120px]" />
      </div>

      <div className="max-w-screen-xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">04 — Attractions & Entertainment</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              A Theme Park
              <br />
              <span className="text-gold-gradient italic">Inside a Mall</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              No other shopping destination in America can offer what MOA's entertainment
              ecosystem delivers — the kind of experiences that create loyalty, extend dwell
              time, and turn a shopping trip into a full-day destination event.
            </p>
            <div className="flex items-center gap-3 text-gold-400">
              <Zap size={14} />
              <span className="text-xs font-light tracking-widest uppercase">
                The Only Mall in America with a Full Indoor Theme Park
              </span>
            </div>
          </motion.div>
        </div>

        {/* ── Cinematic Drone Video Banner ── */}
        <motion.div
          ref={videoRef}
          initial={{ opacity: 0, y: 40 }}
          animate={videoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden mb-4"
          style={{ height: '460px' }}
        >
          {/* Rally Studios viral FPV drone through Nickelodeon Universe */}
          <VideoEmbed
            videoId="FPj2oljjs9Y"
            start={5}
            title="Drone Fly-Through Nickelodeon Universe Mall of America"
          />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-black/10 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10 pointer-events-none" />

          {/* Stat badge top-left */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={videoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute top-7 left-8 z-20"
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 text-[10px] font-medium tracking-[0.16em] uppercase"
              style={{
                background: 'rgba(212,160,23,0.12)',
                border: '1px solid rgba(212,160,23,0.35)',
                color: 'rgba(212,160,23,0.9)',
              }}
            >
              <Zap size={10} fill="currentColor" />
              Live Inside Nickelodeon Universe
            </div>
          </motion.div>

          {/* Bottom-left text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={videoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute bottom-0 left-0 right-0 z-20 p-10 md:p-14"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h3 className="font-display font-light text-white text-3xl md:text-5xl leading-tight mb-3">
                  America's Largest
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
                    Indoor Theme Park
                  </span>
                </h3>
                <p className="text-white/45 text-sm font-light max-w-lg leading-relaxed">
                  7 acres. 27 rides. Full roller coasters. All inside a climate-controlled
                  environment open 365 days a year — rain, snow, or shine.
                </p>
              </div>

              {/* Right side stats */}
              <div className="flex gap-8 shrink-0">
                {[
                  { num: '27', label: 'Rides & Attractions' },
                  { num: '7', label: 'Acres Indoors' },
                  { num: '365', label: 'Days Open' },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div
                      className="font-display font-light text-3xl"
                      style={{ color: '#D4A017' }}
                    >
                      {s.num}
                    </div>
                    <div
                      className="text-[9px] font-light tracking-[0.14em] uppercase mt-1"
                      style={{ color: 'rgba(255,255,255,0.3)' }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Attractions Grid ── */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          {attractions.map((att, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.1 }}
              className="relative h-72 overflow-hidden group"
            >
              <img
                src={att.img}
                alt={att.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Stat badge */}
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-gold-500 text-black text-xs font-mono px-3 py-1 font-medium">
                  {att.stat}
                </div>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="font-display text-2xl font-light text-white mb-2">{att.name}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{att.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── SEA LIFE Video Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative overflow-hidden mb-4"
          style={{ height: '220px' }}
        >
          {/* SEA LIFE Minnesota Aquarium tour */}
          <VideoEmbed videoId="XTtIX2G4qRo" start={15} title="SEA LIFE Minnesota Aquarium Tour" />

          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 pointer-events-none" />

          <div className="absolute inset-0 z-20 flex items-center px-10">
            <div>
              <div
                className="text-[9px] font-light tracking-[0.22em] uppercase mb-2"
                style={{ color: 'rgba(212,160,23,0.7)' }}
              >
                SEA LIFE Minnesota
              </div>
              <div className="font-display font-light text-white text-2xl md:text-3xl leading-tight">
                300ft Ocean Tunnel.
                <br />
                <span
                  className="italic"
                  style={{
                    background: 'linear-gradient(135deg,#D4A017,#F5C842)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  1.3M Gallons of Awesome.
                </span>
              </div>
            </div>
          </div>

          <div
            className="absolute top-5 right-7 z-20 text-[9px] font-light tracking-[0.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.18)' }}
          >
            Minnesota's Largest Aquarium
          </div>
        </motion.div>

        {/* ── Brand Activation CTA ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border border-white/5 p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <div className="section-label mb-2">Brand Activation Opportunity</div>
            <h3 className="font-display text-3xl font-light text-white">
              Your Brand, Surrounded by{' '}
              <span className="text-gold-gradient">America's Most Engaged Visitors</span>
            </h3>
          </div>
          <button
            onClick={() => document.getElementById('sponsorship')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold whitespace-nowrap flex items-center gap-2"
          >
            Explore Partnerships <ArrowRight size={13} />
          </button>
        </motion.div>

      </div>
    </section>
  )
}