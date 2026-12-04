import { PrismaClient } from '@prisma/client';
import { COMPETITIONS } from '../src/competitions/competitions.constants';

const prisma = new PrismaClient();

async function main() {
  let created = 0;

  for (const comp of COMPETITIONS) {
    const result = await prisma.competition.upsert({
      where: { name_season: { name: comp.name, season: comp.season } },
      update: {},
      create: comp,
    });
    if (result) created++;
  }

  console.log(`Seed complete. Processed ${created} competition(s).`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
