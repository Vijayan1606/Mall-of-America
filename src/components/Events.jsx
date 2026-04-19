import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Calendar, Music, Mic2, Building2, ArrowRight } from 'lucide-react'

const eventTypes = [
  {
    icon: Music,
    title: 'Concerts & Live Music',
    desc: "From emerging artists to platinum acts, MOA's event spaces host live music that reaches audiences of 1,000 to 12,000.",
    capacity: 'Up to 12,000',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    desc: 'Product launches, shareholder meetings, team events, and corporate activations with built-in captive audience foot traffic.',
    capacity: 'Up to 5,000',
  },
  {
    icon: Mic2,
    title: 'Brand Activations',
    desc: 'Pop-up experiences, immersive installations, sampling campaigns, and celebrity meet-and-greets in high-traffic zones.',
    capacity: 'Flexible',
  },
  {
    icon: Calendar,
    title: 'Trade Shows & Expos',
    desc: 'Convention-grade event infrastructure with dedicated load-in areas, breakout rooms, and tech-forward A/V capabilities.',
    capacity: '200,000 sq ft',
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

const venueSpecs = [
  { label: 'Max Capacity', value: '12,000' },
  { label: 'Event Spaces', value: '8+' },
  { label: 'Sq Ft Available', value: '200K' },
  { label: 'Annual Events', value: '400+' },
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

export default function Events() {
  const [ref, inView] = useInView()
  const [videoRef, videoInView] = useInView()
  const [ctaRef, ctaInView] = useInView()

  return (
    <section id="events" className="bg-moa-dark py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        {/* ── Header ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">05 — Events & Platform</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              A Global Stage.
              <br />
              <span className="text-gold-gradient italic">40 Million</span>
              <br />
              In the Audience.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 leading-relaxed mb-6">
              Mall of America is not just a place to shop — it is a platform. Brands, artists,
              leagues, and media companies use MOA as a launchpad that generates national press,
              social reach, and direct consumer engagement that no traditional venue can match.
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

        {/* ── Event Type Cards ── */}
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

        {/* ── Atmosphere Video Banner ── */}
        <motion.div
          ref={videoRef}
          initial={{ opacity: 0, y: 40 }}
          animate={videoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden mb-4"
          style={{ height: '340px' }}
        >
          {/* MOA Ultimate Attractions Guide 2024 — official MOA footage with event energy */}
          <VideoEmbed
            videoId="7PF-vJOMxVc"
            start={8}
            title="Mall of America Events & Atmosphere"
          />

          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 z-10 pointer-events-none" />

          {/* Centered content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={videoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-8"
          >
            <div
              className="text-[10px] font-light tracking-[0.25em] uppercase mb-3"
              style={{ color: 'rgba(212,160,23,0.75)' }}
            >
              400+ Events Annually
            </div>
            <h3 className="font-display font-light text-white text-3xl md:text-5xl leading-tight mb-3">
              Every Event Is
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
                A National Moment
              </span>
            </h3>
            <p className="text-white/45 text-sm font-light max-w-md leading-relaxed">
              With 40 million visitors annually, every event at MOA has a built-in audience
              that no traditional venue can replicate.
            </p>
          </motion.div>

          {/* Venue specs — bottom bar inside video */}
          <div className="absolute bottom-0 left-0 right-0 z-20 border-t border-white/10 bg-black/50 backdrop-blur-sm">
            <div className="grid grid-cols-4 divide-x divide-white/10">
              {venueSpecs.map((spec, i) => (
                <div key={i} className="py-3 text-center">
                  <div
                    className="font-display font-light text-xl"
                    style={{ color: '#D4A017' }}
                  >
                    {spec.value}
                  </div>
                  <div
                    className="text-[9px] font-light tracking-[0.12em] uppercase mt-0.5"
                    style={{ color: 'rgba(255,255,255,0.28)' }}
                  >
                    {spec.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Past Event Highlights ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-4"
        >
          <div className="section-label mb-8 text-center">Past Event Highlights</div>
          <div className="grid md:grid-cols-2 gap-px bg-white/5">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="bg-moa-dark p-5 flex items-center justify-between hover:bg-white/[0.02] transition-colors group"
              >
                <div>
                  <div className="text-white font-light text-sm">{h.event}</div>
                  <div className="text-white/30 text-xs mt-1">{h.year}</div>
                </div>
                <div className="text-gold-400 text-xs font-mono text-right">{h.draw}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── CTA Video Block ── */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 30 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative overflow-hidden"
          style={{ height: '360px' }}
        >
          {/* Inside the Mall of America — National Geographic style overview */}
          <VideoEmbed
            videoId="ZXfF2Sj7kms"
            start={20}
            title="Inside Mall of America"
          />

          {/* Heavy dark overlay for CTA legibility */}
          <div className="absolute inset-0 bg-black/72 z-10 pointer-events-none" />

          {/* Centered CTA */}
          <div className="absolute inset-0 z-20 flex items-center justify-center text-center p-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={ctaInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="section-label mb-4">Book Your Event</div>
              <h3 className="font-display text-4xl md:text-5xl font-light text-white mb-8 leading-tight">
                The Stage Is Ready.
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
                  Are You?
                </span>
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-red flex items-center gap-2"
                >
                  Book a Venue Walk-Through <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2 text-white/40 hover:text-gold-400 text-[11px] tracking-[0.15em] uppercase transition-colors border border-white/10 hover:border-gold-500/40 px-5 py-3"
                >
                  Download Event Kit
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}