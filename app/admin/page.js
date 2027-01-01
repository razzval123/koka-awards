'use client'
import { useState, useEffect } from 'react'

export default function AdminPage() {
  const [pending, setPending] = useState([])
  const [msg, setMsg] = useState('')
  const [locked, setLocked] = useState(false)

  async function load() {
    const res = await fetch('/api/admin/pending')
    if (res.ok) setPending(await res.json())
    else setMsg('Нет доступа')
    const st = await fetch('/api/status').then(r => r.json())
    setLocked(st.locked)
  }

  useEffect(() => { load() }, [])

  async function act(id, status) {
    await fetch('/api/admin/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    load()
  }

  async function finalize() {
    if (!confirm('Подвести итоги? Голосование и заявки будут заблокированы.')) return
    const res = await fetch('/api/admin/finalize', { method: 'POST' })
    if (res.ok) {
      setMsg('Итоги подведены!')
      setLocked(true)
    } else {
      setMsg('Ошибка')
    }
  }

  if (msg === 'Нет доступа') return <div className="p-8 text-red-400">{msg}</div>

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-black mb-6">Модерация заявок</h1>

      <button
        onClick={finalize}
        disabled={locked}
        className="mb-8 bg-yellow-500 disabled:bg-gray-600 text-black font-bold px-6 py-3 rounded-xl"
      >
        {locked ? 'Итоги уже подведены' : '🏆 Подвести итоги'}
      </button>

      {pending.length === 0 && <p className="text-gray-500">Нет заявок на модерации</p>}
      <div className="space-y-4">
        {pending.map(c => (
          <div key={c.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="font-bold">{c.nomination.title} → {c.candidateName}</p>
            <p className="text-gray-300 mt-1">{c.situation}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => act(c.id, 'APPROVED')} className="bg-green-500 text-black px-4 py-1 rounded-lg font-bold">Одобрить</button>
              <button onClick={() => act(c.id, 'REJECTED')} className="bg-red-500 px-4 py-1 rounded-lg font-bold">Отклонить</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}