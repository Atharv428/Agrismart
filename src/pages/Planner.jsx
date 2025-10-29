import { useMemo, useState } from 'react'
import { cropDataset, states, soils } from '../mock/crops'

export function Planner() {
  const [form, setForm] = useState({ state: 'MH', soil: 'loam', rainfall: 80, budget: 50000, area: 1 })

  const suggestions = useMemo(() => {
    return cropDataset
      .filter(c => (c.regions.includes(form.state) || c.regions.includes('All')))
      .filter(c => c.soil.includes(form.soil))
      .filter(c => form.rainfall >= c.rainfallMin && form.rainfall <= c.rainfallMax)
      .filter(c => form.budget >= c.budgetMin)
      .map(c => {
        const yieldTons = (c.yieldTonsPerAcre * form.area)
        const revenue = yieldTons * c.pricePerTon
        const expenditure = Math.min(form.budget, c.budgetMax)
        const profit = revenue - expenditure
        const roi = expenditure > 0 ? (profit / expenditure) * 100 : 0
        return { crop: c, revenue, expenditure, profit, roi, yieldTons }
      })
      .sort((a,b)=> b.roi - a.roi)
  }, [form])

  function onDownload() {
    const rows = suggestions.map(s => (
      `${s.crop.name}, yield: ${s.yieldTons.toFixed(2)}t, revenue: ₹${s.revenue.toFixed(0)}, expenditure: ₹${s.expenditure.toFixed(0)}, ROI: ${s.roi.toFixed(1)}%`
    ))
    const content = [
      'AgriSmart Crop Plan',
      `Location: ${form.state} Soil: ${form.soil} Rainfall: ${form.rainfall} Budget: ₹${form.budget}`,
      '',
      ...rows
    ].join('\n')
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'crop-plan.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Crop Planner</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="grid gap-4">
            <label className="grid gap-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">State</span>
              <select value={form.state} onChange={e=>setForm(f=>({...f, state: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent">
                {states.map(s=> <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">Soil Type</span>
              <select value={form.soil} onChange={e=>setForm(f=>({...f, soil: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent">
                {soils.map(s=> <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">Annual Rainfall (cm)</span>
              <input type="number" value={form.rainfall} onChange={e=>setForm(f=>({...f, rainfall: Number(e.target.value)}))} className="px-3 py-2 rounded-md border bg-transparent" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">Budget (₹)</span>
              <input type="number" value={form.budget} onChange={e=>setForm(f=>({...f, budget: Number(e.target.value)}))} className="px-3 py-2 rounded-md border bg-transparent" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">Area (acres)</span>
              <input type="number" value={form.area} onChange={e=>setForm(f=>({...f, area: Number(e.target.value)}))} className="px-3 py-2 rounded-md border bg-transparent" />
            </label>
            <button onClick={onDownload} className="mt-2 px-4 py-2 rounded-md ag-gradient text-white">Download Plan</button>
          </div>
        </div>
        <div className="md:col-span-2 grid gap-4">
          {suggestions.length === 0 && (
            <div className="p-6 rounded-xl border border-dashed text-gray-600 dark:text-gray-300">No suggestions match your inputs. Try adjusting rainfall or budget.</div>
          )}
          {suggestions.map(s => (
            <div key={s.crop.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-1">
                <div className="font-semibold">{s.crop.name}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Duration: {s.crop.durationDays} days • Est. Yield: {s.yieldTons.toFixed(2)} t</div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                <Metric label="Revenue" value={`₹${s.revenue.toFixed(0)}`} />
                <Metric label="Expenditure" value={`₹${s.expenditure.toFixed(0)}`} />
                <Metric label="Profit" value={`₹${s.profit.toFixed(0)}`} />
                <Metric label="ROI" value={`${s.roi.toFixed(1)}%`} />
              </div>
            </div>
          ))}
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


