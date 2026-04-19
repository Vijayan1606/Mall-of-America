import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* YouTube Video Background */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-black">
        <iframe
          src="https://www.youtube.com/embed/FPj2oljjs9Y?autoplay=1&mute=1&loop=1&playlist=FPj2oljjs9Y&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&start=5&vq=hd720&hd=1"
          allow="autoplay; encrypted-media"
          allowFullScreen
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '150vw',
            height: '150vh',
            minWidth: '100%',
            minHeight: '100%',
            pointerEvents: 'none',
            border: 'none',
          }}
        />
      </div>

      {/* Left-side dark gradient for text readability */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-black/75 via-black/35 to-black/20 pointer-events-none" />

      {/* Bottom fade into stats bar */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[2] bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-[3] opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
          mixBlendMode: 'overlay',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pb-28">

        {/* Location Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="inline-block border border-amber-500/40 text-amber-400/80 text-[10px] font-light tracking-[0.22em] uppercase px-5 py-1.5 rounded-full mb-7"
        >
          Mall of America · Bloomington, MN
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-light text-white leading-[0.92] mb-5"
          style={{
            fontSize: 'clamp(52px, 9vw, 96px)',
            textShadow: '0 0 100px rgba(212,160,23,0.15)',
          }}
        >
          America's
          <br />
          <span
            className="italic"
            style={{
              background: 'linear-gradient(135deg, #D4A017, #F5C842, #B8860B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Greatest
          </span>
          <br />
          Destination
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-white/50 text-sm md:text-base font-light max-w-xl mx-auto mt-4 mb-10 leading-relaxed"
        >
          500+ stores. 40 million annual visitors. One extraordinary platform
          for retail, entertainment, and brand experiences unlike anywhere else
          on earth.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {/* Primary CTA */}
          <button
            onClick={() => scrollTo('leasing')}
            className="text-black text-[11px] font-medium tracking-[0.14em] uppercase px-7 py-3 rounded-sm transition-opacity hover:opacity-85"
            style={{ background: 'linear-gradient(135deg, #D4A017, #C8920E)' }}
          >
            Explore Leasing
          </button>

          {/* Secondary CTA */}
          <button
            onClick={() => scrollTo('events')}
            className="text-white text-[11px] font-light tracking-[0.14em] uppercase px-7 py-3 rounded-sm border border-white/25 hover:border-amber-500/50 hover:text-amber-400/80 transition-all"
          >
            Book an Event
          </button>

          {/* Ghost CTA */}
          <button
            onClick={() => scrollTo('sponsorship')}
            className="flex items-center gap-2 text-white/35 hover:text-amber-400/70 text-[10px] tracking-[0.18em] uppercase px-4 py-3 transition-colors"
          >
            <Play size={9} fill="currentColor" />
            Sponsorship
          </button>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 1.6 }}
        className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/[0.07] bg-black/50 backdrop-blur-md"
      >
        <div className="max-w-2xl mx-auto px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: '40M+', label: 'Annual Visitors' },
            { num: '5.6M', label: 'Square Feet' },
            { num: '500+', label: 'Stores & Dining' },
            { num: '#1', label: 'Visited in USA' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="font-display font-light text-2xl md:text-3xl"
                style={{ color: '#D4A017' }}
              >
                {stat.num}
              </div>
              <div className="text-[9px] font-light tracking-[0.15em] uppercase text-white/30 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ delay: 2.2 }}
        className="absolute bottom-20 right-7 z-10 hidden md:flex flex-col items-center gap-3"
      >
        <span
          className="text-[9px] tracking-[0.2em] uppercase text-white/20"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-7"
          style={{ background: 'linear-gradient(to bottom, #D4A017, transparent)' }}
        />
      </motion.div>

    </section>
  )
}