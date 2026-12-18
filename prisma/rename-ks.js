const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const result = await prisma.nomination.updateMany({
    where: { slug: 'ks-koka' },
    data: { title: 'Момент кс кока' },
  })
  console.log('Обновлено:', result.count)
}

main().finally(() => prisma.$disconnect())