'use client'
import { useState } from 'react'

export default function VoteButton({ candidateId }) {
  const [voted, setVoted] = useState(false)
  const [error, setError] = useState('')

  async function vote() {
    const res = await fetch('/api/vote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidateId }),
    })
    if (res.ok) {
      setVoted(true)
    } else {
      const data = await res.json()
      setError(data.error || 'Ошибка')
    }
  }

  if (voted) return <span className="text-green-400 text-sm">✓ Голос учтён</span>

  return (
    <div>
      <button
        onClick={vote}
        className="mt-2 bg-green-500 hover:bg-green-400 text-black font-bold px-4 py-1 rounded-lg text-sm"
      >
        Голосовать
      </button>
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  )
}