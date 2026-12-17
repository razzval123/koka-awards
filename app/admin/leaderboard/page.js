'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function LeaderboardPage() {
  const [data, setData] = useState([])
  const [msg, setMsg] = useState('')

  useEffect(() => {
    fetch('/api/admin/leaderboard')
      .then(r => {
        if (!r.ok) throw new Error('Нет доступа')
        return r.json()
      })
      .then(setData)
      .catch(e => setMsg(e.message))
  }, [])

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
      <div className="max-w-5xl mx-auto">
        <Link href="/admin" className="inline-block mb-6 text-gray-400 hover:text-white transition">
          ← Назад в админку
        </Link>

        <h1 className="text-4xl font-black mb-8 text-green-400">🏆 Таблица лидеров</h1>

        <div className="space-y-8">
          {data.map(n => {
            const top = n.candidates[0]
            const second = n.candidates[1]
            const gap = top && second ? top.votes - second.votes : null

            return (
              <div key={n.id} className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{n.icon}</span>
                  <h2 className="text-2xl font-bold" style={{ color: n.color }}>{n.title}</h2>
                </div>

                {n.candidates.length === 0 ? (
                  <p className="text-gray-500 text-sm">Нет одобренных кандидатов.</p>
                ) : (
                  <>
                    {top && (
                      <div className="mb-4 p-4 rounded-xl bg-green-500/10 border border-green-500/40 flex items-center gap-4">
                        {top.avatar ? (
                          <img src={top.avatar} alt="" className="w-14 h-14 rounded-full" />
                        ) : (
                          <div className="w-14 h-14 rounded-full bg-gray-700" />
                        )}
                        <div className="flex-1">
                          <div className="text-xs text-green-400 uppercase tracking-wider font-bold">Лидер</div>
                          <div className="text-xl font-black">{top.name}</div>
                          {gap !== null && (
                            <div className="text-xs text-gray-400">
                              Отрыв от второго места: +{gap}
                            </div>
                          )}
                        </div>
                        <div className="text-4xl font-black text-green-400">{top.votes}</div>
                      </div>
                    )}

                    <div className="space-y-2">
                      {n.candidates.map((c, idx) => (
                        <div key={c.id} className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
                          <span className="w-6 text-center text-sm text-gray-500">#{idx + 1}</span>
                          {c.avatar ? (
                            <img src={c.avatar} alt="" className="w-8 h-8 rounded-full" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-gray-700" />
                          )}
                          <span className="flex-1 text-sm">{c.name}</span>
                          <span className="font-bold text-green-400">{c.votes}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}