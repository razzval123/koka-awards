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
  const pending = await prisma.candidate.findMany({
    where: { status: 'PENDING' },
    include: { nomination: true },
    orderBy: { createdAt: 'desc' },
  })
  return Response.json(pending)
}