import Link from 'next/link'
import { PrismaClient } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'
import Confetti from './Confetti'
import Snowfall from '@/components/Snowfall'
import SnowDrifts from '@/components/SnowDrifts'
import HolidayDeco from '@/components/HolidayDeco'
import LogoutButton from '@/components/LogoutButton'

const prisma = new PrismaClient()

export default async function Home() {
  const session = await getServerSession(authOptions)
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  const nominations = await prisma.nomination.findMany({
    where: { slug: { not: 'frog-koka-king' } },
  })

  // Шапка с кнопками как на твоём скрине
  const TopBar = () => (
    <div className="absolute top-6 right-8 z-30 flex items-center gap-3">
      {session?.user?.id === '430347617306804235' && (
        <Link
          href="/admin"
          className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded-xl text-sm transition shadow-lg"
        >
          Админка
        </Link>
      )}
      {session?.user && (
        <>
          <div className="flex items-center gap-2 bg-black/40 border border-white/20 px-3 py-1.5 rounded-xl backdrop-blur">
            {session.user.image && (
              <img src={session.user.image} alt="" className="w-6 h-6 rounded-full object-cover" />
            )}
            <span className="text-sm text-white">{session.user.name}</span>
          </div>
          <LogoutButton />
        </>
      )}
    </div>
  )

  // Если итоги подведены — пьедестал
  if (settings?.resultsLocked) {
    const results = await prisma.awardResult.findMany({ orderBy: { place: 'asc' } })
    return (
      <main
        className="min-h-screen bg-cover bg-center bg-no-repeat relative text-white p-8 overflow-hidden"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70 -z-10" />
        <Snowfall />
        <SnowDrifts />
        <HolidayDeco />
        <Confetti />
        <TopBar />
        <div className="max-w-3xl mx-auto text-center relative z-10 pt-16">
          <h1 className="text-6xl font-black text-green-400 mb-2 drop-shadow-lg">🐸 ПРЕМИЯ КОКА</h1>
          <p className="text-gray-200 mb-12 text-xl">Итоги подведены</p>

          <div className="flex items-end justify-center gap-4 mb-12">
            {results[1] && (
              <div className="flex flex-col items-center">
                <img src={results[1].avatar || '/default.png'} className="w-16 h-16 rounded-full border-2 border-gray-300 mb-2 shadow-lg object-cover" />
                <p className="font-bold">{results[1].username}</p>
                <p className="text-sm text-gray-300">{results[1].totalVotes} голосов</p>
                <div className="w-20 h-24 bg-gray-400 rounded-t-lg mt-2 flex items-center justify-center text-2xl text-black font-black">2</div>
              </div>
            )}
            {results[0] && (
              <div className="flex flex-col items-center">
                <img src={results[0].avatar || '/default.png'} className="w-20 h-20 rounded-full border-4 border-yellow-400 mb-2 shadow-xl object-cover" />
                <p className="font-black text-yellow-400 text-xl">👑 {results[0].username}</p>
                <p className="text-sm text-gray-200">{results[0].totalVotes} голосов</p>
                <div className="w-24 h-32 bg-yellow-400 rounded-t-lg mt-2 flex items-center justify-center text-3xl font-black text-black">1</div>
              </div>
            )}
            {results[2] && (
              <div className="flex flex-col items-center">
                <img src={results[2].avatar || '/default.png'} className="w-16 h-16 rounded-full border-2 border-orange-400 mb-2 shadow-lg object-cover" />
                <p className="font-bold">{results[2].username}</p>
                <p className="text-sm text-gray-300">{results[2].totalVotes} голосов</p>
                <div className="w-20 h-16 bg-orange-600 rounded-t-lg mt-2 flex items-center justify-center text-2xl font-black">3</div>
              </div>
            )}
          </div>
        </div>
      </main>
    )
  }

  // Обычная главная (до подведения итогов)
  return (
    <main
      className="min-h-screen bg-cover bg-center bg-no-repeat relative text-white p-8 flex flex-col justify-between overflow-hidden"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <Snowfall />
      <SnowDrifts />
      <HolidayDeco />
      <TopBar />

      <div className="max-w-5xl mx-auto w-full text-center relative z-10 pt-20">
        <h1 className="text-6xl font-black text-green-400 mb-4 drop-shadow-xl">🐸 ПРЕМИЯ КОКА</h1>
        <p className="text-gray-200 mb-12 text-2xl drop-shadow-md">
          Жаба кока награждает лучших (и худших) 31 декабря
        </p>

        <div className="flex gap-4 justify-center mb-12">
          <Link href="/submit" className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-lg shadow-lg transition">
            Предложить кандидата
          </Link>
          <Link href="/vote" className="bg-white/20 hover:bg-white/30 px-8 py-4 rounded-xl text-lg border border-white/30 backdrop-blur transition">
            Голосовать
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nominations.map(n => (
            <Link key={n.id} href={`/nomination/${n.slug}`} className="p-6 rounded-2xl border border-white/20 hover:border-white/50 transition backdrop-blur-md" style={{ background: `linear-gradient(135deg, ${n.color}33, rgba(0,0,0,0.6))` }}>
              <div className="text-4xl mb-2">{n.icon}</div>
              <h2 className="text-xl font-bold" style={{ color: n.color }}>{n.title}</h2>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}