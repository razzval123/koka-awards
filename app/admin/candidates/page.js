'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function AllCandidatesPage() {
  const [list, setList] = useState([])
  const [msg, setMsg] = useState('')
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const res = await fetch('/api/admin/all-candidates')
    if (res.ok) setList(await res.json())
    else setMsg('Нет доступа')
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function remove(id) {
    if (!confirm('Удалить кандидата вместе с голосами?')) return
    const res = await fetch('/api/admin/delete-candidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    })
    if (res.ok) load()
    else alert('Ошибка удаления')
  }

  if (msg) return (
    <main className="min-h-screen bg-black text-white p-8">
      <Link href="/admin" className="inline-block mb-6 text-gray-400 hover:text-white transition">
        ← Назад в админку
      </Link>
      <div className="text-red-400">{msg}</div>
    </main>
  )

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin" className="inline-block mb-6 text-gray-400 hover:text-white transition">
          ← Назад в админку
        </Link>

        <h1 className="text-4xl font-black mb-8 text-green-400">Все кандидаты</h1>

        {loading && <p className="text-gray-500">Загрузка...</p>}
        {!loading && list.length === 0 && <p className="text-gray-500">Кандидатов нет</p>}

        <div className="space-y-3">
          {list.map(c => (
            <div key={c.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-4">
              {c.candidateAvatar ? (
                <img src={c.candidateAvatar} alt="" className="w-12 h-12 rounded-full" />
              ) : (
                <div className="w-12 h-12 rounded-full bg-gray-700" />
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold">{c.candidateName}</span>
                  <span className="text-xs px-2 py-0.5 rounded bg-white/10" style={{ color: c.nomination.color }}>
                    {c.nomination.icon} {c.nomination.title}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    c.status === 'APPROVED' ? 'bg-green-500/20 text-green-300' :
                    c.status === 'REJECTED' ? 'bg-red-500/20 text-red-300' :
                    'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {c.status}
                  </span>
                  <span className="text-xs text-gray-400">голосов: {c._count.votes}</span>
                </div>
                <p className="text-gray-300 mt-1 text-sm">{c.situation}</p>
              </div>
              <button
                onClick={() => remove(c.id)}
                className="bg-red-500 hover:bg-red-400 text-white font-bold px-4 py-1 rounded-lg text-sm shrink-0"
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}