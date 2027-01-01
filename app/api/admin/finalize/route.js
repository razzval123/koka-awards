import { getServerSession } from 'next-auth'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'

const prisma = new PrismaClient()
const MODERATOR_IDS = ['430347617306804235'] // впиши сюда свой Discord ID

export async function POST() {
  const session = await getServerSession(authOptions)
  if (!session || !MODERATOR_IDS.includes(session.user.id)) {
    return Response.json({ error: 'Нет доступа' }, { status: 403 })
  }

  const votes = await prisma.vote.findMany({
    where: {
      candidate: { nomination: { slug: { not: 'frog-koka-king' } } },
    },
    include: { user: true },
  })

  const totals = {}
  for (const v of votes) {
    const u = v.user
    if (!totals[u.id]) {
      totals[u.id] = { userId: u.id, username: u.username, avatar: u.avatar, totalVotes: 0 }
    }
    totals[u.id].totalVotes += 1
  }

  const sorted = Object.values(totals)
    .sort((a, b) => b.totalVotes - a.totalVotes)
    .slice(0, 3)

  await prisma.awardResult.deleteMany({})
  for (let i = 0; i < sorted.length; i++) {
    await prisma.awardResult.create({
      data: {
        place: i + 1,
        userId: sorted[i].userId,
        username: sorted[i].username,
        avatar: sorted[i].avatar,
        totalVotes: sorted[i].totalVotes,
      },
    })
  }

  await prisma.settings.update({
    where: { id: 1 },
    data: { resultsLocked: true, lockedAt: new Date() },
  })

  return Response.json({ ok: true })
}