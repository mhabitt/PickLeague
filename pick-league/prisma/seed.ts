import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const competitions = [
    { name: 'Premier League', country: 'England', season: '2024/25' },
    { name: 'LaLiga',         country: 'Spain',   season: '2024/25' },
    { name: 'Serie A',        country: 'Italy',   season: '2024/25' },
    { name: 'Ligue 1',        country: 'France',  season: '2024/25' },
    { name: 'Bundesliga',     country: 'Germany', season: '2024/25' },
  ];

  for (const data of competitions) {
    await prisma.competition.upsert({
      where: { name_season: { name: data.name, season: data.season } },
      update: {},
      create: data,
    });
  }

  console.log('Seeded 5 competitions.');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
