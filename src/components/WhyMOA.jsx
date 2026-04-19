import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { MapPin, Users, TrendingUp, Globe } from 'lucide-react'
import interior from '../assets/Interior.jpg'
import exterior from '../assets/exterior.png'

const stats = [
  { num: '40M+', label: 'Annual Visitors', sub: 'More than Disneyland & Disney World combined' },
  { num: '5.6M', label: 'Sq Ft of Space', sub: 'Equivalent to 88 football fields' },
  { num: '520+', label: 'Stores & Restaurants', sub: 'Largest in the US by retail space' },
  { num: '$2B+', label: 'Annual Retail Sales', sub: 'Top performing retail destination nationally' },
  { num: '13K', label: 'Daily Employees', sub: "One of Minnesota's largest employers" },
  { num: '30%', label: 'Out-of-State Visitors', sub: 'National & international draw' },
]

const pillars = [
  {
    icon: MapPin,
    title: 'Prime Location',
    desc: "Minutes from MSP International Airport. Direct access to I-494 & I-35W. 20 minutes from downtown Minneapolis. 29M+ people within a day's drive.",
  },
  {
    icon: Users,
    title: 'Unmatched Demographics',
    desc: 'Median household income $85K+. Visitors aged 18–44 represent 52% of foot traffic. Diverse national and international audience year-round.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Performance',
    desc: 'Consistently top-5 US retail destination by sales per square foot. Anchor tenants report 2–4x their national average performance at MOA.',
  },
  {
    icon: Globe,
    title: 'Global Platform',
    desc: 'Featured in international media year-round. Designated tourism destination. Hub for global brand launches, celebrity events, and cultural moments.',
  },
]

// Reusable YouTube embed component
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

export default function WhyMOA() {
  const [ref, inView] = useInView()
  const [statsRef, statsInView] = useInView()
  const [videoRef, videoInView] = useInView()

  return (
    <section id="why" className="bg-moa-dark py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* Background dot texture */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-screen-xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="grid md:grid-cols-2 gap-16 mb-24 items-end">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">01 — The Property</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              This Is Not
              <br />
              <span className="text-gold-gradient italic">Just A Mall</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-white/50 text-lg font-light leading-relaxed mb-6">
              Mall of America is the most visited destination in the United States — a fully
              integrated retail, entertainment, and hospitality ecosystem that generates cultural
              moments, brand authority, and unrivaled commercial returns.
            </p>
            <p className="text-white/30 text-sm leading-relaxed">
              For prospective tenants, sponsors, and event partners, there is no venue in America
              that offers this combination of foot traffic, demographics, media reach, and
              experiential capability under one roof.
            </p>
            <div className="gold-line mt-8" />
          </motion.div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/5" ref={statsRef}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-moa-dark p-8 md:p-10 group hover:bg-white/[0.03] transition-colors"
            >
              <div className="stat-number text-5xl md:text-6xl text-gold-gradient mb-3">
                {stat.num}
              </div>
              <div className="text-white font-light text-sm mb-2">{stat.label}</div>
              <div className="text-white/30 text-xs leading-relaxed">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* ── Cinematic Video Banner ── */}
        <motion.div
          ref={videoRef}
          initial={{ opacity: 0, y: 40 }}
          animate={videoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-16 relative overflow-hidden"
          style={{ height: '420px' }}
        >
          {/* Aerial exterior flyover — ProMedia Productions */}
          <VideoEmbed videoId="fbqRnLoRPU8" start={4} title="Mall of America Aerial Footage" />

          {/* Dark overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/50 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-10 pointer-events-none" />

          {/* Overlay text */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-10 md:p-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={videoInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div
                className="text-[10px] font-light tracking-[0.22em] uppercase mb-3"
                style={{ color: 'rgba(212,160,23,0.75)' }}
              >
                5.6 Million Square Feet
              </div>
              <h3 className="font-display font-light text-white text-3xl md:text-5xl leading-tight mb-4">
                A Destination Built<br />
                <span
                  className="italic"
                  style={{
                    background: 'linear-gradient(135deg,#D4A017,#F5C842,#B8860B)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  At Unprecedented Scale
                </span>
              </h3>
              <p className="text-white/45 text-sm font-light max-w-lg leading-relaxed">
                Adjacent to MSP International Airport. Within a day's drive of 29 million people.
                The single most powerful commercial platform in the United States.
              </p>
            </motion.div>
          </div>

          {/* Corner accent */}
          <div
            className="absolute top-6 right-8 z-20 text-[9px] font-light tracking-[0.2em] uppercase"
            style={{ color: 'rgba(255,255,255,0.2)' }}
          >
            Bloomington, MN · Est. 1992
          </div>
        </motion.div>

        {/* ── Pillars ── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
              className="border border-white/5 p-7 card-hover group"
            >
              <div className="w-10 h-10 border border-gold-500/30 flex items-center justify-center mb-5 group-hover:border-gold-500 transition-colors">
                <pillar.icon size={18} className="text-gold-500" />
              </div>
              <h3 className="text-white font-light text-base mb-3">{pillar.title}</h3>
              <p className="text-white/35 text-xs leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Image Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 flex flex-col md:grid md:grid-cols-3 gap-3 md:h-64"
        >
          {/* Interior photo — large */}
          <div className="md:col-span-2 relative overflow-hidden h-64 md:h-full min-h-0 shrink-0">
            <img
              src={interior}
              alt="Mall of America Interior"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Right column: exterior + since badge */}
          <div className="grid grid-rows-2 gap-3 h-64 md:h-full min-h-0 shrink-0">
            <div className="relative overflow-hidden h-full min-h-0">
              <img
                src={exterior}
                alt="MOA Exterior"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="bg-moa-red flex items-center justify-center p-4 text-center h-full min-h-0">
              <div>
                <div className="font-display text-2xl font-light text-white">Since 1992</div>
                <div className="section-label text-[0.5rem] text-white/60 mt-1">
                  Redefining American Retail
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}