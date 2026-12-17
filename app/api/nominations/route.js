import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
export async function GET() {
  const nominations = await prisma.nomination.findMany()
  return Response.json(nominations)
}