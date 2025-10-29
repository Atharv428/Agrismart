import { useState } from 'react'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function onSubmit(e){
    e.preventDefault()
    const msgs = JSON.parse(localStorage.getItem('ag_msgs')||'[]')
    msgs.push({ ...form, at: new Date().toISOString() })
    localStorage.setItem('ag_msgs', JSON.stringify(msgs))
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Contact & Feedback</h2>
      {sent && <div className="mb-4 p-3 rounded-md bg-emerald-100 text-emerald-900">Thanks! We received your message.</div>}
      <form onSubmit={onSubmit} className="grid gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
        <label className="grid gap-1 text-sm">
          <span>Name</span>
          <input required value={form.name} onChange={e=>setForm(f=>({...f, name: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent" />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Email</span>
          <input type="email" required value={form.email} onChange={e=>setForm(f=>({...f, email: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent" />
        </label>
        <label className="grid gap-1 text-sm">
          <span>Message</span>
          <textarea required value={form.message} onChange={e=>setForm(f=>({...f, message: e.target.value}))} className="px-3 py-2 rounded-md border bg-transparent h-36" />
        </label>
        <button className="px-4 py-2 rounded-md ag-gradient text-white">Send</button>
      </form>
    </div>
  )
}


