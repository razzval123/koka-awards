import Link from 'next/link'
import { PrismaClient } from '@prisma/client'
import Confetti from './Confetti'

const prisma = new PrismaClient()

export default async function Home() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  const nominations = await prisma.nomination.findMany({
    where: { slug: { not: 'frog-koka-king' } },
  })

  if (settings?.resultsLocked) {
    const results = await prisma.awardResult.findMany({ orderBy: { place: 'asc' } })
    return (
      <main className="min-h-screen bg-gradient-to-b from-green-950 via-black to-black text-white p-8">
        <Confetti />
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-6xl font-black text-green-400 mb-2">🐸 ПРЕМИЯ КОКА</h1>
          <p className="text-gray-400 mb-12">Итоги подведены</p>

          <div className="flex items-end justify-center gap-4 mb-12">
            {results[1] && (
              <div className="flex flex-col items-center">
                <img src={results[1].avatar || '/default.png'} className="w-16 h-16 rounded-full border-2 border-gray-400 mb-2" />
                <p className="font-bold">{results[1].username}</p>
                <p className="text-sm text-gray-400">{results[1].totalVotes} голосов</p>
                <div className="w-20 h-24 bg-gray-500 rounded-t-lg mt-2 flex items-center justify-center text-2xl">2</div>
              </div>
            )}
            {results[0] && (
              <div className="flex flex-col items-center">
                <img src={results[0].avatar || '/default.png'} className="w-20 h-20 rounded-full border-4 border-yellow-400 mb-2" />
                <p className="font-black text-yellow-400">👑 {results[0].username}</p>
                <p className="text-sm text-gray-300">{results[0].totalVotes} голосов</p>
                <div className="w-24 h-32 bg-yellow-500 rounded-t-lg mt-2 flex items-center justify-center text-3xl font-black text-black">1</div>
              </div>
            )}
            {results[2] && (
              <div className="flex flex-col items-center">
                <img src={results[2].avatar || '/default.png'} className="w-16 h-16 rounded-full border-2 border-orange-400 mb-2" />
                <p className="font-bold">{results[2].username}</p>
                <p className="text-sm text-gray-400">{results[2].totalVotes} голосов</p>
                <div className="w-20 h-16 bg-orange-600 rounded-t-lg mt-2 flex items-center justify-center text-2xl">3</div>
              </div>
            )}
          </div>

          <h2 className="text-2xl font-bold mb-4">Победители по номинациям</h2>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-950 via-black to-black text-white p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-6xl font-black text-center mb-4 text-green-400">🐸 ПРЕМИЯ КОКА</h1>
        <p className="text-center text-gray-400 mb-12 text-xl">
          Жаба кока награждает лучших (и худших) 31 декабря
        </p>
        <div className="flex gap-4 justify-center mb-12">
          <Link href="/submit" className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-lg">Предложить кандидата</Link>
          <Link href="/vote" className="bg-white/10 hover:bg-white/20 px-8 py-4 rounded-xl text-lg border border-white/20">Голосовать</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nominations.map(n => (
            <Link key={n.id} href={`/nomination/${n.slug}`} className="p-6 rounded-2xl border border-white/10 hover:border-white/30 transition" style={{ background: `linear-gradient(135deg, ${n.color}22, transparent)` }}>
              <div className="text-4xl mb-2">{n.icon}</div>
              <h2 className="text-xl font-bold" style={{ color: n.color }}>{n.title}</h2>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}