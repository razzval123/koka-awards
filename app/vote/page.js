import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth/next'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import Snowfall from '@/components/Snowfall'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function VotePage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/login')

  const nominations = await prisma.nomination.findMany({
    include: {
      _count: { select: { candidates: { where: { status: 'APPROVED' } } } },
    },
  })

  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
      <Snowfall density={40} />

      {/* Первый экран: как раньше — видна только часть номинаций, без сугробов */}
      <section className="relative z-10 h-screen overflow-hidden p-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/" className="inline-block mb-6 text-gray-400 hover:text-white transition">
            ← На главную
          </Link>
          <h1 className="text-4xl font-black mb-8 text-green-400">Голосование</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {nominations.slice(0, 9).map(n => (
              <Link
                key={n.id}
                href={`/nomination/${n.slug}`}
                className="p-6 rounded-2xl border border-white/10 hover:border-white/30 transition"
                style={{ background: `linear-gradient(135deg, ${n.color}22, transparent)` }}
              >
                <div className="text-4xl mb-2">{n.icon}</div>
                <h2 className="text-xl font-bold" style={{ color: n.color }}>{n.title}</h2>
                <p className="text-xs text-gray-500 mt-2">Кандидатов: {n._count.candidates}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Пасхалка: прокрути вниз до конца */}
      <section className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <p className="text-gray-500 mb-6 text-sm uppercase tracking-widest">Пасхалка</p>
        <img
          src="/easter-egg.png"
          alt="Пасхалка"
          className="max-h-[80vh] w-auto rounded-2xl shadow-2xl border border-white/10"
        />
      </section>
    </main>
  )
}