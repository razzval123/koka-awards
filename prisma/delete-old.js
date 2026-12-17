const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  // Сначала удаляем голоса у кандидатов без аватарки
  const votesResult = await prisma.vote.deleteMany({
    where: {
      candidate: {
        candidateAvatar: null,
      },
    },
  })
  console.log('Удалено голосов:', votesResult.count)

  // Теперь удаляем самих кандидатов без аватарки
  const candidatesResult = await prisma.candidate.deleteMany({
    where: {
      candidateAvatar: null,
    },
  })
  console.log('Удалено кандидатов:', candidatesResult.count)
}

main().finally(() => prisma.$disconnect())