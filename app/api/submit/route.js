import { getServerSession } from 'next-auth'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'

const prisma = new PrismaClient()

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session) return Response.json({ error: 'Войди через Discord' }, { status: 401 })

  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  if (settings?.resultsLocked) {
    return Response.json({ error: 'Приём заявок закрыт' }, { status: 403 })
  }

  const { nominationId, candidateName, situation } = await req.json()
  if (!nominationId || !candidateName || !situation) {
    return Response.json({ error: 'Заполни все поля' }, { status: 400 })
  }

  await prisma.candidate.create({
    data: {
      nominationId: Number(nominationId),
      candidateName,
      situation,
      submittedBy: session.user.id,
      status: 'PENDING',
    },
  })

  return Response.json({ ok: true })
}