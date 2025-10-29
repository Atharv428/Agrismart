import { useMemo, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export function Roi() {
  const [inputs, setInputs] = useState({ area: 1, seed: 5000, fertilizer: 3000, labor: 4000, water: 2000, other: 1000, pricePerTon: 30000, yieldPerAcreTons: 1.2 })

  const calc = useMemo(() => {
    const expenditure = (inputs.seed + inputs.fertilizer + inputs.labor + inputs.water + inputs.other)
    const revenue = inputs.area * inputs.yieldPerAcreTons * inputs.pricePerTon
    const profit = revenue - expenditure
    const roi = expenditure > 0 ? (profit / expenditure) * 100 : 0
    return { expenditure, revenue, profit, roi }
  }, [inputs])

  const chartData = [
    { name: 'Expenditure', amount: calc.expenditure },
    { name: 'Revenue', amount: calc.revenue },
    { name: 'Profit', amount: calc.profit },
  ]

  function num(name) {
    return (
      <input type="number" value={inputs[name]} onChange={e=>setInputs(v=>({...v, [name]: Number(e.target.value)}))} className="px-3 py-2 rounded-md border bg-transparent" />
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">ROI Calculator</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 grid gap-3 text-sm">
          <label className="grid gap-1"><span>Area (acres)</span>{num('area')}</label>
          <label className="grid gap-1"><span>Seed cost (₹)</span>{num('seed')}</label>
          <label className="grid gap-1"><span>Fertilizer (₹)</span>{num('fertilizer')}</label>
          <label className="grid gap-1"><span>Labor (₹)</span>{num('labor')}</label>
          <label className="grid gap-1"><span>Water (₹)</span>{num('water')}</label>
          <label className="grid gap-1"><span>Other (₹)</span>{num('other')}</label>
          <label className="grid gap-1"><span>Price per ton (₹)</span>{num('pricePerTon')}</label>
          <label className="grid gap-1"><span>Yield per acre (t)</span>{num('yieldPerAcreTons')}</label>
        </div>
        <div className="md:col-span-2 grid gap-6">
          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="font-semibold mb-2">Results</div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <Metric label="Expenditure" value={`₹${calc.expenditure.toFixed(0)}`} />
              <Metric label="Revenue" value={`₹${calc.revenue.toFixed(0)}`} />
              <Metric label="Profit" value={`₹${calc.profit.toFixed(0)}`} />
              <Metric label="ROI" value={`${calc.roi.toFixed(1)}%`} />
            </div>
          </div>
          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="amount" fill="#16a34a" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

function Metric({ label, value }) {
  return (
    <div className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
      <div className="text-gray-600 dark:text-gray-400 text-xs">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  )
}


