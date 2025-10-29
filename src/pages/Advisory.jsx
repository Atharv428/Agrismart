import { useMemo, useState } from 'react'

const mockWeather = [
  { day: 'Today', temp: 31, rain: 20, wind: 8 },
  { day: 'Tue', temp: 29, rain: 40, wind: 10 },
  { day: 'Wed', temp: 28, rain: 70, wind: 12 },
  { day: 'Thu', temp: 30, rain: 10, wind: 7 },
  { day: 'Fri', temp: 27, rain: 60, wind: 9 },
]

export function Advisory() {
  const [season, setSeason] = useState('kharif')
  const [crop, setCrop] = useState('Wheat')

  const alerts = useMemo(() => {
    const list = []
    if (season === 'kharif') list.push('Sowing window opens soon. Prepare seed beds.')
    if (season === 'rabi') list.push('Irrigation advisable during vegetative growth.')
    if (mockWeather[2].rain > 50) list.push('High rainfall expected mid-week. Delay fertilizer application.')
    list.push('Scout for pests in the morning and evening.')
    return list
  }, [season])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Eco Advisory</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm">Season</span>
            <select value={season} onChange={e=>setSeason(e.target.value)} className="px-3 py-2 rounded-md border bg-transparent">
              <option value="kharif">Kharif</option>
              <option value="rabi">Rabi</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="text-sm">Crop</span>
            <input value={crop} onChange={e=>setCrop(e.target.value)} className="px-3 py-2 rounded-md border bg-transparent" />
          </label>
          <div className="text-sm text-gray-600 dark:text-gray-300">Ask AgriBot (coming soon)</div>
          <button className="px-4 py-2 rounded-md border">Open Chatbot</button>
        </div>
        <div className="md:col-span-2 grid gap-6">
          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="font-semibold mb-3">5-day Weather</div>
            <div className="grid grid-cols-5 gap-3 text-sm">
              {mockWeather.map(w => (
                <div key={w.day} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <div className="font-medium">{w.day}</div>
                  <div>{w.temp}°C</div>
                  <div>Rain {w.rain}%</div>
                  <div>Wind {w.wind} km/h</div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="font-semibold mb-3">Seasonal Alerts</div>
            <ul className="list-disc pl-5 space-y-2 text-sm">
              {alerts.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


