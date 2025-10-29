import { useEffect, useMemo, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [plans, setPlans] = useState(() => JSON.parse(localStorage.getItem('ag_plans')||'[]'))

  useEffect(() => {
    const u = localStorage.getItem('ag_user')
    if (!u) navigate('/login')
    else setUser(JSON.parse(u))
  }, [navigate])

  const notifications = useMemo(()=>[
    { id: 1, text: 'Rain expected this week. Consider irrigation planning.' },
    { id: 2, text: 'New subsidy announced for micro-irrigation in MH.' },
  ],[])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Welcome {user?.email?.split('@')[0]}</h2>
        <button onClick={()=>{localStorage.removeItem('ag_user'); navigate('/')}} className="px-3 py-1.5 rounded-md border">Logout</button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="font-semibold mb-2">Saved Plans</div>
          <ul className="text-sm list-disc pl-5 space-y-1">
            {plans.length===0 && <li>No plans yet. Create one in the Planner.</li>}
            {plans.map((p,i)=>(<li key={i}>{p}</li>))}
          </ul>
          <NavLink to="/planner" className="inline-block mt-3 px-3 py-1.5 rounded-md ag-gradient text-white">Create Plan</NavLink>
        </div>
        <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800 md:col-span-2">
          <div className="font-semibold mb-2">Notifications</div>
          <ul className="text-sm list-disc pl-5 space-y-1">
            {notifications.map(n => <li key={n.id}>{n.text}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}


