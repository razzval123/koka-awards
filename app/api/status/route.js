import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function GET() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } })
  return Response.json({ locked: settings?.resultsLocked ?? false })
}