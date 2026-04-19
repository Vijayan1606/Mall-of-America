import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import MallVideo from './MallVideo'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const scrollDown = () => {
    document.getElementById('why')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-screen min-h-[900px] flex items-center justify-center overflow-hidden pb-20">
      {/* Canvas Background */}
      <div className="absolute inset-0 z-0">
        <MallVideo className="absolute inset-0 w-full h-full" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 z-[2]" />

      {/* CSS grain texture */}
      <div
        className="absolute inset-0 z-[3] opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          mixBlendMode: 'overlay',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl sm:text-7xl md:text-9xl font-light text-white leading-tight md:leading-[0.9] mb-4"
          style={{ textShadow: '0 0 120px rgba(212,160,23,0.2)' }}
        >
          America's
          <br />
          <span className="text-gold-gradient italic">Greatest</span>
          <br />
          Destination
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="text-white/60 text-base md:text-lg font-light max-w-2xl mx-auto mt-6 mb-12 leading-relaxed"
        >
          500+ stores. 40 million annual visitors. One extraordinary platform for retail,
          entertainment, and brand experiences unlike anywhere else on earth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-gold"
          >
            Explore Leasing
          </button>
          <button
            onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-red"
          >
            Book An Event
          </button>
          <button
            onClick={() => document.getElementById('sponsorship')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-xs tracking-widest uppercase"
          >
            <Play size={12} fill="currentColor" />
            Sponsorship
          </button>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.8 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/40 backdrop-blur-sm"
      >
        <div className="max-w-screen-xl mx-auto px-8 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { num: '40M+', label: 'Annual Visitors' },
            { num: '5.6M', label: 'Square Feet' },
            { num: '500+', label: 'Stores & Dining' },
            { num: '#1', label: 'Visited Destination in USA' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-light text-gold-400">{stat.num}</div>
              <div className="section-label text-[0.5rem] text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2.2 }}
        className="absolute bottom-48 lg:bottom-36 right-8 z-10 hidden md:flex flex-col items-center gap-2 text-white/30 hover:text-gold-500 transition-colors"
      >
        <span className="section-label text-[0.5rem] [writing-mode:vertical-rl]">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  )
}