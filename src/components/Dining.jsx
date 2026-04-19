import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const diningTypes = [
  { title: 'Fine Dining', desc: 'Upscale sit-down restaurants serving cocktails, elevated cuisine, and full-service experiences.', count: '15+' },
  { title: 'Fast Casual', desc: 'High-quality, quick-serve concepts from national brands and local favorites.', count: '60+' },
  { title: 'Food Court', desc: 'Two expansive food courts with over 25 options each, anchoring the east and west wings.', count: '50+' },
  { title: 'Bars & Lounges', desc: 'Full-service bars, sports viewing lounges, and cocktail destinations for adult visitors.', count: '10+' },
]

export default function Dining() {
  const [ref, inView] = useInView()

  return (
    <section id="dining" className="bg-moa-dark py-32 px-6 overflow-hidden" ref={ref}>
      <div className="max-w-screen-xl mx-auto">

        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-4">03 — Dining & Lifestyle</div>
            <h2 className="font-display text-6xl md:text-7xl font-light leading-tight">
              50+ Restaurants.<br />
              <span className="text-gold-gradient italic">Zero Reasons</span><br />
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
              Food is not an amenity at Mall of America. It is a destination in itself. From celebrity chef concepts to beloved local institutions, our dining landscape drives dwell time, repeat visits, and premium revenue per visitor.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="stat-number text-4xl text-gold-gradient">$47</div>
                <div className="text-white/40 text-xs mt-1">Average F&B spend per visit</div>
              </div>
              <div>
                <div className="stat-number text-4xl text-gold-gradient">3.4h</div>
                <div className="text-white/40 text-xs mt-1">Average visitor dwell time</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dining type cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {diningTypes.map((type, i) => {
            const bgImages = [
              'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=600&q=80', // Fine Dining
              'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600&q=80', // Fast Casual
              'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80', // Food Court
              'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', // Bars & Lounges
            ];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative border border-white/5 p-7 overflow-hidden group card-hover h-64 flex flex-col justify-end"
              >
                <div className={`absolute inset-0 bg-[url('${bgImages[i]}')] bg-cover bg-center opacity-30 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
                <div className="stat-number text-4xl text-gold-500 absolute top-4 right-4">{type.count}</div>
                <div className="text-white font-light text-xl mb-2 relative z-10">{type.title}</div>
                <div className="text-white/60 text-xs leading-relaxed relative z-10">{type.desc}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Visual row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative h-72 overflow-hidden"
        >
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80"
            alt="Premium Dining"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-black/60" />
          <div className="absolute inset-0 flex items-center px-12">
            <div className="max-w-sm">
              <div className="section-label mb-3">F&B Leasing Opportunity</div>
              <h3 className="font-display text-4xl font-light text-white mb-4">
                Join the Most Visited Restaurant Row in the Midwest
              </h3>
              <button onClick={() => document.getElementById('leasing')?.scrollIntoView({ behavior: 'smooth' })} className="btn-gold text-[0.6rem] py-2.5">
                F&B Leasing Inquiry
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
