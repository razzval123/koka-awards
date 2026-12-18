import Link from 'next/link'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import LogoutButton from '@/components/LogoutButton'
import Snowfall from '@/components/Snowfall'
import SnowDrifts from '@/components/SnowDrifts'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const session = await getServerSession(authOptions)

  return (
    <main className="relative min-h-screen text-white overflow-hidden">
      {/* Старый фон */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg.jpg')", filter: 'brightness(0.45) contrast(1.1)' }}
      />
      {/* Твой новогодний PNG поверх — прозрачные места пропускают старый фон */}
      <div
        className="absolute inset-0 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/newyear.png')" }}
      />
      {/* Виньетка */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.85) 70%, rgba(0,0,0,1) 100%)',
        }}
      />

      <Snowfall />
      <SnowDrifts />

      <div className="relative z-30 max-w-5xl mx-auto p-8">
        <div className="flex justify-end gap-3 mb-6">
          {session ? (
            <>
              {session.user.id === '430347617306804235' && (
                <Link
                  href="/admin"
                  className="bg-purple-600/30 hover:bg-purple-600/50 px-4 py-2 rounded-lg border border-purple-500/40 text-sm"
                >
                  Админка
                </Link>
              )}
              <span className="bg-white/10 px-4 py-2 rounded-lg border border-white/20 text-sm flex items-center gap-2">
                {session.user.image && <img src={session.user.image} alt="" className="w-5 h-5 rounded-full" />}
                {session.user.name}
              </span>
              <LogoutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="bg-white/10 hover:bg-white/20 px-5 py-2 rounded-lg border border-white/20 text-sm"
            >
              Войти через Discord
            </Link>
          )}
        </div>

        <div className="flex flex-col items-center justify-center min-h-[70vh]">
          <h1 className="text-6xl font-black text-center mb-4 text-green-400 drop-shadow-[0_0_25px_rgba(74,222,128,0.6)]">
            🐸 ПРЕМИЯ КОКА
          </h1>
          <p className="text-center text-gray-300 mb-12 text-xl">
            Жаба кока награждает лучших (и худших) 31 декабря
          </p>

          <div className="flex gap-4 justify-center">
            <Link
              href="/submit"
              className="bg-green-500 hover:bg-green-400 text-black font-bold px-8 py-4 rounded-xl text-lg"
            >
              Предложить кандидата
            </Link>
            <Link
              href="/vote"
              className="bg-white/10 hover:bg-white/20 px-8 py-4 rounded-xl text-lg border border-white/20 backdrop-blur"
            >
              Голосовать
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}