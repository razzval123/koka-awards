'use client'
import { useState, useEffect } from 'react'

export default function SubmitPage() {
  const [nominations, setNominations] = useState([])
  const [form, setForm] = useState({ nominationId: '', candidateName: '', situation: '' })
  const [msg, setMsg] = useState('')
  const [locked, setLocked] = useState(false)

  useEffect(() => {
    fetch('/api/nominations').then(r => r.json()).then(setNominations)
    fetch('/api/status').then(r => r.json()).then(d => setLocked(d.locked))
  }, [])

  async function submit(e) {
    e.preventDefault()
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    setMsg(res.ok ? 'Заявка отправлена на модерацию!' : data.error)
  }

  if (locked) {
    return (
      <main className="min-h-screen bg-black text-white p-8 flex items-center justify-center">
        <p className="text-2xl text-red-400">Приём заявок закрыт</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <form onSubmit={submit} className="max-w-lg mx-auto space-y-4">
        <h1 className="text-3xl font-black text-green-400">Предложить кандидата</h1>
        <select
          required
          className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          value={form.nominationId}
          onChange={e => setForm({ ...form, nominationId: e.target.value })}
        >
          <option value="">Выбери номинацию</option>
          {nominations.filter(n => n.slug !== 'frog-koka-king').map(n => (
            <option key={n.id} value={n.id}>{n.title}</option>
          ))}
        </select>
        <input
          required
          placeholder="Ник кандидата"
          className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          value={form.candidateName}
          onChange={e => setForm({ ...form, candidateName: e.target.value })}
        />
        <textarea
          required
          placeholder="Опиши ситуацию"
          rows={4}
          className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          value={form.situation}
          onChange={e => setForm({ ...form, situation: e.target.value })}
        />
        <button className="w-full bg-green-500 text-black font-bold py-3 rounded-lg">Отправить</button>
        {msg && <p className="text-center text-green-400">{msg}</p>}
      </form>
    </main>
  )
}