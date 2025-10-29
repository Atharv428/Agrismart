import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    // mock auth
    localStorage.setItem('ag_user', JSON.stringify({ email }))
    navigate('/dashboard')
  }

  return (
    <div className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <h2 className="text-2xl font-bold mb-6">Login / Register</h2>
      <form onSubmit={onSubmit} className="grid gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
        <label className="grid gap-1 text-sm">
          <span>Email</span>
          <input type="email" required value={email} onChange={e=>setEmail(e.target.value)} className="px-3 py-2 rounded-md border bg-transparent" />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Password</span>
          <input type="password" required value={password} onChange={e=>setPassword(e.target.value)} className="px-3 py-2 rounded-md border bg-transparent" />
        </label>
        <button className="px-4 py-2 rounded-md ag-gradient text-white">Continue</button>
      </form>
    </div>
  )
}


