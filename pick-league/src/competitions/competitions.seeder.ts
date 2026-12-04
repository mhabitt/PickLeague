import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { COMPETITIONS } from './competitions.constants';

@Injectable()
export class CompetitionsSeeder {
  private readonly logger = new Logger(CompetitionsSeeder.name);

  constructor(private prisma: PrismaService) {}

  async seed() {
    let created = 0;

    for (const comp of COMPETITIONS) {
      const exists = await this.prisma.competition.findUnique({
        where: { name_season: { name: comp.name, season: comp.season } },
      });

      if (!exists) {
        await this.prisma.competition.create({ data: comp });
        this.logger.log(`Created: ${comp.name} (${comp.season})`);
        created++;
      }
    }

    if (created === 0) {
      this.logger.log('All competitions already exist, nothing to seed.');
    } else {
      this.logger.log(`Seeded ${created} new competition(s).`);
    }
  }
}
