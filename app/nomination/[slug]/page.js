import { PrismaClient } from '@prisma/client'
import VoteButton from './VoteButton'

const prisma = new PrismaClient()

export default async function NominationPage({ params }) {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  const locked = settings?.resultsLocked ?? false

  const nomination = await prisma.nomination.findUnique({
    where: { slug: params.slug },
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
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-black mb-8" style={{ color: nomination.color }}>
          {nomination.icon} {nomination.title}
        </h1>

        {nomination.candidates.length === 0 && (
          <p className="text-gray-500">Пока нет одобренных кандидатов.</p>
        )}

        <div className="space-y-4">
          {nomination.candidates.map(c => (
            <div key={c.id} className="p-5 rounded-xl bg-white/5 border border-white/10">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold">{c.candidateName}</h3>
                  <p className="text-gray-300 mt-1">{c.situation}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-green-400">{c._count.votes}</div>
                  {!locked && <VoteButton candidateId={c.id} nominationSlug={nomination.slug} />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}