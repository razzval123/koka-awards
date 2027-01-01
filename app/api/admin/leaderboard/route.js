import { getServerSession } from 'next-auth/next'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'

const prisma = new PrismaClient()
const MODERATOR_IDS = ['430347617306804235']

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session || !MODERATOR_IDS.includes(session.user.id)) {
    return Response.json({ error: 'Нет доступа' }, { status: 403 })
  }

  const nominations = await prisma.nomination.findMany({
    include: {
      candidates: {
        where: { status: 'APPROVED' },
        include: { _count: { select: { votes: true } } },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  const result = nominations.map(n => {
    const sorted = [...n.candidates].sort((a, b) => b._count.votes - a._count.votes)
    return {
      id: n.id,
      slug: n.slug,
      title: n.title,
      color: n.color,
      icon: n.icon,
      candidates: sorted.map(c => ({
        id: c.id,
        name: c.candidateName,
        avatar: c.candidateAvatar,
        votes: c._count.votes,
      })),
    }
  })

  return Response.json(result)
}
