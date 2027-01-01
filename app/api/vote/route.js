import { getServerSession } from 'next-auth'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'

const prisma = new PrismaClient()

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return Response.json({ error: 'Войди через Discord' }, { status: 401 })

  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  if (settings?.resultsLocked) {
    return Response.json({ error: 'Голосование завершено' }, { status: 403 })
  }

  const { candidateId } = await req.json()
  const candidate = await prisma.candidate.findUnique({ where: { id: candidateId } })
  if (!candidate || candidate.status !== 'APPROVED') {
    return Response.json({ error: 'Кандидат недоступен' }, { status: 400 })
  }

  const existing = await prisma.vote.findFirst({
    where: {
      userId: session.user.id,
      candidate: { nominationId: candidate.nominationId },
    },
  })
  if (existing) {
    return Response.json({ error: 'Ты уже голосовал в этой номинации' }, { status: 400 })
  }

  await prisma.vote.create({
    data: { candidateId, userId: session.user.id },
  })

  return Response.json({ ok: true })
}