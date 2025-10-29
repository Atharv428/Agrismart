import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useI18n } from '../i18n'

export function Home() {
  const { t } = useI18n()
  return (
    <div>
      <section className="relative overflow-hidden">
        <AnimatedBackdrop />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 relative">
          <div className="max-w-3xl">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight"
            >
              {t.title.replace('AgriSmart', '')}<span className="text-primary-600">AgriSmart</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-lg text-gray-600 dark:text-gray-300"
            >
              {t.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <NavLink to="/planner" className="px-5 py-3 rounded-md ag-gradient text-white shadow-lg">{t.startPlanning}</NavLink>
              <NavLink to="/schemes" className="px-5 py-3 rounded-md border border-gray-300 dark:border-gray-700">{t.exploreSchemes}</NavLink>
              <NavLink to="/login" className="px-5 py-3 rounded-md border border-gray-300 dark:border-gray-700">{t.login}</NavLink>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-6 md:grid-cols-3">
        {[
          { title: 'Crop Planner', desc: 'Find best crops by soil, rainfall, and budget.', to: '/planner' },
          { title: 'Eco Advisory', desc: 'Weather, soil tips, and seasonal alerts.', to: '/advisory' },
          { title: 'ROI Calculator', desc: 'Estimate costs, profits, and ROI% with charts.', to: '/roi' },
        ].map((c) => (
          <NavLink key={c.title} to={c.to} className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow glass">
            <div className="text-lg font-semibold">{c.title}</div>
            <div className="text-gray-600 dark:text-gray-300 mt-2">{c.desc}</div>
          </NavLink>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20 grid gap-6 md:grid-cols-2">
        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="font-semibold mb-2">AI Crop Advisor</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">Ask: What crop is best for my soil? (Coming soon)</div>
          <button className="px-4 py-2 rounded-md border">Open Advisor</button>
        </div>
        <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="font-semibold mb-2">AI Disease Detector</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">Upload a leaf image to detect diseases. (Placeholder)</div>
          <button className="px-4 py-2 rounded-md border">Upload Image</button>
        </div>
      </section>
    </div>
  )
}

function AnimatedBackdrop() {
  return (
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 ag-gradient opacity-20" />
      {/* Growing crops as lines */}
      <svg className="absolute bottom-0 left-0 right-0 w-full h-40 md:h-60" preserveAspectRatio="none">
        {[...Array(14)].map((_, i) => (
          <motion.line
            key={i}
            x1={i * 80 + 20}
            x2={i * 80 + 20}
            y1="100%"
            y2="0%"
            stroke="currentColor"
            className="text-emerald-500/40"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: i * 0.08, ease: 'easeOut' }}
          />
        ))}
      </svg>
    </div>
  )
}


