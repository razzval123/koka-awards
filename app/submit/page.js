'use client'
import { useState, useEffect, useMemo } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Snowfall from '@/components/Snowfall'
import SnowDrifts from '@/components/SnowDrifts'

export default function SubmitPage() {
  const { status } = useSession()
  const router = useRouter()
  const [nominations, setNominations] = useState([])
  const [members, setMembers] = useState([])
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ nominationId: '', situation: '' })
  const [situationImage, setSituationImage] = useState(null)
  const [preview, setPreview] = useState(null)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login')
  }, [status, router])

  useEffect(() => {
    fetch('/api/nominations').then(r => r.json()).then(setNominations)
    fetch('/api/members').then(r => r.json()).then(data => {
      if (Array.isArray(data)) setMembers(data.filter(m => m.id !== '1583203061659336706'))
    })
  }, [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return members.slice(0, 50)
    return members.filter(m => m.username.toLowerCase().includes(q)).slice(0, 50)
  }, [search, members])

  if (status === 'loading' || status === 'unauthenticated') {
    return <div className="p-8 text-white">Загрузка...</div>
  }

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setMsg('Можно прикреплять только изображения')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        // Сжимаем до max 800px по ширине и JPEG 0.7
        const canvas = document.createElement('canvas')
        const maxW = 800
        const scale = Math.min(1, maxW / img.width)
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7)
        setSituationImage(dataUrl)
        setPreview(dataUrl)
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }

  async function submit(e) {
    e.preventDefault()
    if (!selected) return setMsg('Выбери кандидата из списка')
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nominationId: form.nominationId,
        candidateName: selected.username,
        candidateId: selected.id,
        candidateAvatar: selected.avatar,
        situation: form.situation,
        situationImage,
      }),
    })
    const data = await res.json()
    setMsg(res.ok ? 'Заявка отправлена на модерацию!' : data.error)
  }

  return (
    <main className="relative min-h-screen bg-black text-white p-8 overflow-hidden">
      <Snowfall density={50} />
      <SnowDrifts />

      <div className="relative z-30 max-w-lg mx-auto">
        <div className="mb-4 flex justify-between items-center">
          <Link href="/" className="text-gray-400 hover:text-white transition">← На главную</Link>
          <button onClick={() => signOut({ callbackUrl: '/' })} className="text-sm text-gray-400 hover:text-red-400 transition">Выйти</button>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <h1 className="text-3xl font-black text-green-400">Предложить кандидата</h1>

          <select
            required
            className="w-full p-3 rounded-lg bg-black text-white border border-white/20"
            value={form.nominationId}
            onChange={e => setForm({ ...form, nominationId: e.target.value })}
          >
            <option value="" className="bg-black text-white">Выбери номинацию</option>
            {nominations.map(n => (
              <option key={n.id} value={n.id} className="bg-black text-white">{n.title}</option>
            ))}
          </select>

          {selected ? (
            <div className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10 border border-green-500/40">
              {selected.avatar ? (
                <img src={selected.avatar} alt="" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-700" />
              )}
              <div className="flex-1">
                <div className="font-bold">{selected.username}</div>
                <div className="text-xs text-gray-500">ID: {selected.id}</div>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="text-red-400 text-sm">Сменить</button>
            </div>
          ) : (
            <div>
              <input
                type="text"
                placeholder="Поиск по нику..."
                className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-white/10">
                {filtered.length === 0 && <div className="p-3 text-gray-500 text-sm">Никто не найден</div>}
                {filtered.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelected(m)}
                    className="w-full flex items-center gap-3 p-2 hover:bg-white/10 transition text-left"
                  >
                    {m.avatar ? (
                      <img src={m.avatar} alt="" className="w-8 h-8 rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-700" />
                    )}
                    <span className="text-sm">{m.username}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <textarea
            required
            placeholder="Опиши ситуацию"
            rows={4}
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-500"
            value={form.situation}
            onChange={e => setForm({ ...form, situation: e.target.value })}
          />

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Фото к ситуации (необязательно)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="w-full p-2 rounded-lg bg-white/10 border border-white/20 text-sm text-gray-300 file:bg-green-500 file:text-black file:border-0 file:rounded-md file:px-3 file:py-1 file:mr-3 file:font-bold"
            />
            {preview && (
              <div className="mt-3 relative">
                <img src={preview} alt="Превью" className="rounded-lg max-h-64 w-auto" />
                <button
                  type="button"
                  onClick={() => { setPreview(null); setSituationImage(null) }}
                  className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded"
                >
                  Убрать
                </button>
              </div>
            )}
          </div>

          <button className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-3 rounded-lg">Отправить</button>
          {msg && <p className="text-center text-green-400">{msg}</p>}
        </form>
      </div>
    </main>
  )
}