'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AdminPage() {
  const [pending, setPending] = useState([])
  const [msg, setMsg] = useState('')

  async function load() {
    const res = await fetch('/api/admin/pending')
    if (res.ok) setPending(await res.json())
    else setMsg('Нет доступа')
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

  if (msg) return (
    <main className="min-h-screen bg-black text-white p-8">
      <Link href="/" className="inline-block mb-6 text-gray-400 hover:text-white transition">
        ← На главную
      </Link>
      <div className="text-red-400">{msg}</div>
    </main>
  )

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-block mb-6 text-gray-400 hover:text-white transition">
          ← На главную
        </Link>

        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h1 className="text-3xl font-black">Модерация заявок</h1>
          <div className="flex gap-3">
            <Link
              href="/admin/leaderboard"
              className="bg-yellow-500/20 hover:bg-yellow-500/40 px-5 py-2 rounded-lg border border-yellow-500/40 font-bold text-yellow-300"
            >
              🏆 Таблица лидеров
            </Link>
            <Link
              href="/admin/candidates"
              className="bg-red-500/20 hover:bg-red-500/40 px-5 py-2 rounded-lg border border-red-500/40 font-bold text-red-300"
            >
              🗑 Все кандидаты
            </Link>
          </div>
        </div>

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
      </div>
    </main>
  )
}