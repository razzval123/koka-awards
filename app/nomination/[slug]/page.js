import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth/next'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/pages/api/auth/[...nextauth]'
import VoteButton from './VoteButton'
import Snowfall from '@/components/Snowfall'
import SnowDrifts from '@/components/SnowDrifts'

export const dynamic = 'force-dynamic'

const prisma = new PrismaClient()

export default async function NominationPage({ params }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/login')

  const { slug } = await params
  const nomination = await prisma.nomination.findUnique({
    where: { slug },
    include: {
      candidates: {
        where: { status: 'APPROVED' },
        include: { _count: { select: { votes: true } } },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!nomination) return <div className="p-8 text-white">Номинация не найдена</div>

  return (
    <main className="relative min-h-screen bg-black text-white p-8 overflow-hidden">
      <Snowfall density={45} />
      <SnowDrifts />

      <div className="relative z-30 max-w-3xl mx-auto">
        <Link href="/vote" className="inline-block mb-6 text-gray-400 hover:text-white transition">← К голосованию</Link>

        <h1 className="text-4xl font-black mb-8" style={{ color: nomination.color }}>
          {nomination.icon} {nomination.title}
        </h1>

        {nomination.candidates.length === 0 && (
          <p className="text-gray-500">Пока нет одобренных кандидатов.</p>
        )}

        <div className="space-y-4">
          {nomination.candidates.map(c => (
            <div key={c.id} className="p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="flex justify-between items-start gap-4">
                <div className="flex gap-4 items-start">
                  {c.candidateAvatar ? (
                    <img src={c.candidateAvatar} alt="" className="w-12 h-12 rounded-full bg-gray-800" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-800" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold">{c.candidateName}</h3>
                    <p className="text-gray-300 mt-1">{c.situation}</p>
                    {c.situationImage && (
                      <img
                        src={c.situationImage}
                        alt="Фото ситуации"
                        className="mt-3 rounded-lg max-h-64 w-auto border border-white/10"
                      />
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-black text-green-400">{c._count.votes}</div>
                  <VoteButton candidateId={c.id} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}