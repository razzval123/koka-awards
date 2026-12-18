import { getServerSession } from 'next-auth/next'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/pages/api/auth/[...nextauth]'

const prisma = new PrismaClient()

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return Response.json({ error: 'Войди через Discord' }, { status: 401 })

  const { nominationId, candidateName, candidateId, candidateAvatar, situation, situationImage } = await req.json()
  if (!nominationId || !candidateName || !situation) {
    return Response.json({ error: 'Заполни все поля' }, { status: 400 })
  }

  await prisma.user.upsert({
    where: { id: session.user.id },
    update: {},
    create: {
      id: session.user.id,
      username: session.user.name || 'unknown',
      avatar: session.user.image || null,
    },
  })

  await prisma.candidate.create({
    data: {
      nominationId: Number(nominationId),
      candidateName,
      candidateId: candidateId || null,
      candidateAvatar: candidateAvatar || null,
      situationImage: situationImage || null,
      situation,
      submittedBy: session.user.id,
      status: 'PENDING',
    },
  })

  return Response.json({ ok: true })
}