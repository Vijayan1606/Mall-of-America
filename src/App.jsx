import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import WhyMOA from './components/WhyMOA'
import Retail from './components/Retail'
import Dining from './components/Dining'
import Entertainment from './components/Entertainment'
import Events from './components/Events'
import Sponsorship from './components/Sponsorship'
import Leasing from './components/Leasing'
import Contact from './components/Contact'
import Footer from './components/Footer'

function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onDone, 400)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 80)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-[#080808] flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="w-16 h-16 border border-yellow-600 flex items-center justify-center mx-auto mb-6">
          <span className="text-yellow-500 font-serif text-3xl font-bold">M</span>
        </div>
        <div className="font-serif text-white text-xl tracking-[0.4em] uppercase mb-2">Mall of America</div>
        <div className="text-white/30 text-[0.55rem] tracking-widest uppercase font-mono">Bloomington · Minnesota · Est. 1992</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-48"
      >
        <div className="h-px bg-white/10 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-yellow-600 transition-all duration-100"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <div className="text-white/20 text-[0.5rem] tracking-widest uppercase font-mono">Loading</div>
          <div className="text-yellow-500 text-[0.5rem] font-mono">{Math.min(Math.round(progress), 100)}%</div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="bg-[#080808] min-h-screen">
      <CustomCursor />
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" onDone={() => setLoading(false)} />
        ) : (
          <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
            <Nav />
            <main>
              <Hero />
              <WhyMOA />
              <Retail />
              <Dining />
              <Entertainment />
              <Events />
              <Sponsorship />
              <Leasing />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
