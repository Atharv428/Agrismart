import { useMemo, useState } from 'react'
import { schemeCategories, schemeDataset } from '../mock/schemes'

export function Schemes() {
  const [filters, setFilters] = useState({ state: '', category: '', crop: '' })
  const schemes = useMemo(() => {
    return schemeDataset.filter(s => (
      (!filters.state || s.state === 'All' || s.state === filters.state) &&
      (!filters.category || s.category === filters.category) &&
      (!filters.crop || s.crop.toLowerCase().includes(filters.crop.toLowerCase()))
    ))
  }, [filters])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Government Schemes</h2>
      <div className="grid md:grid-cols-4 gap-6">
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 grid gap-3 text-sm">
          <label className="grid gap-1"><span>State</span>
            <input placeholder="e.g. MH" value={filters.state} onChange={e=>setFilters(f=>({...f, state: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent" />
          </label>
          <label className="grid gap-1"><span>Category</span>
            <select value={filters.category} onChange={e=>setFilters(f=>({...f, category: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent">
              <option value="">All</option>
              {schemeCategories.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
          <label className="grid gap-1"><span>Crop</span>
            <input placeholder="e.g. Wheat" value={filters.crop} onChange={e=>setFilters(f=>({...f, crop: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent" />
          </label>
        </div>
        <div className="md:col-span-3 grid gap-4">
          {schemes.map(s => (
            <div key={s.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 flex items-center justify-between">
              <div>
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{s.state} • {s.category}</div>
              </div>
              <div className="flex gap-2">
                <a className="px-4 py-2 rounded-md border" href={s.url} target="_blank" rel="noreferrer">Know More</a>
                <a className="px-4 py-2 rounded-md ag-gradient text-white" href={s.url} target="_blank" rel="noreferrer">Apply Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


