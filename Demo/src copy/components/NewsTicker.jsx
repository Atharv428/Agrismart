import { useEffect, useState } from 'react'

const HEADLINES = [
  'IMD: Above-normal rainfall forecast in central India this week',
  'New subsidy announced for micro-irrigation in MH',
  'Market Update: Wheat prices steady; rice marginal dip',
]

export function NewsTicker() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % HEADLINES.length), 4000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="w-full bg-sky-100 dark:bg-sky-900 text-sky-900 dark:text-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 text-sm">
        <span className="font-medium">News:</span> {HEADLINES[i]}
      </div>
    </div>
  )
}


