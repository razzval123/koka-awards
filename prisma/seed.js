const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

const nominations = [
  { slug: 'baba-frog-koka', title: 'Баба жаба кока', color: '#ec4899', icon: '🐸' },
  { slug: 'rage-koka', title: 'Рейдж кока', color: '#ef4444', icon: '😡' },
  { slug: 'kokamine', title: 'Кокамайн', color: '#f59e0b', icon: '⛏️' },
  { slug: 'pod-yob-koka', title: 'Подъеб кока', color: '#8b5cf6', icon: '😏' },
  { slug: 'ks-koka', title: 'Кс кока', color: '#06b6d4', icon: '🎯' },
  { slug: 'mem-koka', title: 'Мем кока', color: '#10b981', icon: '😂' },
  { slug: 'zavoz-koka', title: 'Завоз кока', color: '#3b82f6', icon: '📦' },
  { slug: 'nedopara-koka', title: 'Недопара кока', color: '#f472b6', icon: '💔' },
  { slug: 'debil-koka', title: 'Дебил кока', color: '#78716c', icon: '🤪' },
  { slug: 'zaeb-koka', title: 'Заеб кока', color: '#dc2626', icon: '😤' },
  { slug: 'ruina-koka', title: 'Руина кока', color: '#a16207', icon: '💀' },
  { slug: 'razocharovanie-koka', title: 'Разочарование кока', color: '#6b7280', icon: '😞' },
  { slug: 'geroy-koka', title: 'Герой кока', color: '#eab308', icon: '🦸' },
  { slug: 'zlodey-koka', title: 'Злодей кока', color: '#7c3aed', icon: '🦹' },
  { slug: 'pizdabol-koka', title: 'Пиздабол кока', color: '#14b8a6', icon: '🗣️' },
  { slug: 'vezunchik-koka', title: 'Везунчик кока', color: '#84cc16', icon: '🍀' },
  { slug: 'krinzh-koka', title: 'Кринж кока', color: '#f97316', icon: '😬' },
  { slug: 'dushnila-koka', title: 'Душнила кока', color: '#64748b', icon: '🥱' },
]

async function main() {
  for (const n of nominations) {
    await prisma.nomination.upsert({
      where: { slug: n.slug },
      update: {},
      create: n,
    })
  }
  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, resultsLocked: false },
  })
  console.log('Номинации и настройки добавлены')
}

main().finally(() => prisma.$disconnect())