import { getServerSession } from 'next-auth/next'
import { PrismaClient } from '@prisma/client'
import { authOptions } from '@/app/api/auth/[...nextauth]/auth'

const prisma = new PrismaClient()
const MODERATOR_IDS = ['430347617306804235']

export async function POST(req) {
  const session = await getServerSession(authOptions)
  if (!session || !MODERATOR_IDS.includes(session.user.id)) {
    return Response.json({ error: 'Нет доступа' }, { status: 403 })
  }

  const { id } = await req.json()
  if (!id) return Response.json({ error: 'Не указан id' }, { status: 400 })

  // Сначала удаляем голоса, привязанные к кандидату
  await prisma.vote.deleteMany({ where: { candidateId: id } })
  // Потом самого кандидата
  await prisma.candidate.delete({ where: { id } })

  return Response.json({ ok: true })
}
