import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ArrowRight, Phone, Mail, MapPin, CheckCircle } from 'lucide-react'
import americaImg from '../assets/America.png'

const paths = [
  { id: 'leasing', label: 'Retail Leasing', desc: 'Open a store, kiosk, or pop-up' },
  { id: 'sponsorship', label: 'Sponsorship', desc: 'Brand activation or partnership' },
  { id: 'events', label: 'Event Booking', desc: 'Concert, corporate, or activation' },
]

export default function Contact() {
  const [ref, inView] = useInView()
  const [selected, setSelected] = useState('leasing')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-black py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* BG glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/5 blur-[160px] pointer-events-none" />

      <div className="max-w-screen-xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">08 — Let's Talk</div>
            <h2 className="font-display text-6xl md:text-8xl font-light leading-tight mb-6">
              Your Next Move<br />
              <span className="text-gold-gradient italic">Starts Here</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
              Whether you're opening a flagship, planning an activation, or booking a venue —
              our team is ready to make it happen at America's greatest destination.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left — form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Inquiry type selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-8">
              {paths.map((path) => (
                <button
                  key={path.id}
                  onClick={() => setSelected(path.id)}
                  className={`p-4 border text-left transition-all duration-300 ${selected === path.id
                    ? 'border-gold-500 bg-gold-500/5'
                    : 'border-white/5 hover:border-white/15'
                    }`}
                >
                  <div className={`text-xs font-light mb-1 transition-colors ${selected === path.id ? 'text-gold-400' : 'text-white/60'}`}>
                    {path.label}
                  </div>
                  <div className="text-white/25 text-[0.6rem] leading-tight">{path.desc}</div>
                </button>
              ))}
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border border-gold-500/30 p-12 text-center"
              >
                <CheckCircle size={40} className="text-gold-500 mx-auto mb-4" />
                <h3 className="font-display text-3xl font-light text-white mb-3">
                  Thank You, {form.name.split(' ')[0]}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  Our team will be in touch within 24 business hours. We look forward to building something extraordinary together.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="section-label text-[0.5rem] text-white/30 block mb-2">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:border-gold-500/50 focus:outline-none transition-colors"
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label className="section-label text-[0.5rem] text-white/30 block mb-2">Company *</label>
                    <input
                      required
                      value={form.company}
                      onChange={e => setForm({ ...form, company: e.target.value })}
                      className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:border-gold-500/50 focus:outline-none transition-colors"
                      placeholder="Brand Name"
                    />
                  </div>
                </div>
                <div>
                  <label className="section-label text-[0.5rem] text-white/30 block mb-2">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:border-gold-500/50 focus:outline-none transition-colors"
                    placeholder="jane@company.com"
                  />
                </div>
                <div>
                  <label className="section-label text-[0.5rem] text-white/30 block mb-2">Phone</label>
                  <input
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:border-gold-500/50 focus:outline-none transition-colors"
                    placeholder="+1 (000) 000-0000"
                  />
                </div>
                <div>
                  <label className="section-label text-[0.5rem] text-white/30 block mb-2">Tell Us About Your Interest</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-transparent border border-white/10 px-4 py-3 text-white text-sm placeholder-white/20 focus:border-gold-500/50 focus:outline-none transition-colors resize-none"
                    placeholder="Share your vision, space requirements, timeline, or any questions..."
                  />
                </div>
                <button type="submit" className="btn-gold w-full justify-center py-4">
                  Submit Inquiry <ArrowRight size={14} />
                </button>
                <p className="text-white/20 text-[0.6rem] text-center">
                  Our leasing, partnership, and events teams respond within 24 business hours.
                </p>
              </form>
            )}
          </motion.div>

          {/* Right — info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {/* Property image */}
            <div className="relative h-52 overflow-hidden group">
              <img
                src={americaImg}
                alt="Mall of America"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <div className="text-white font-display text-xl font-light">Mall of America</div>
                <div className="text-white/50 text-xs">Bloomington, Minnesota 55425</div>
              </div>
            </div>

            {/* Contact info */}
            <div className="space-y-5">
              {[
                { icon: MapPin, label: 'Address', value: '60 East Broadway, Bloomington, MN 55425' },
                { icon: Phone, label: 'Leasing & Events', value: '+1 (952) 883-8800' },
                { icon: Mail, label: 'Partnership Inquiries', value: 'partnerships@mallofamerica.com' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 border-b border-white/5 pb-5">
                  <div className="w-8 h-8 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <item.icon size={14} className="text-gold-500" />
                  </div>
                  <div>
                    <div className="section-label text-[0.5rem] text-white/30 mb-1">{item.label}</div>
                    <div className="text-white/70 text-sm font-light">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick facts */}
            <div className="border border-white/5 p-6 bg-white/[0.02]">
              <div className="section-label mb-4">Response Times</div>
              <div className="space-y-3">
                {[
                  { type: 'Leasing Inquiries', time: '< 24 hours' },
                  { type: 'Sponsorship Proposals', time: '< 48 hours' },
                  { type: 'Event Booking', time: '< 24 hours' },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-white/40 text-xs">{r.type}</span>
                    <span className="text-gold-400 text-xs font-mono">{r.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}