import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { CompetitionsSeeder } from './competitions/competitions.seeder';

@Injectable()
export class AppBootstrapService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AppBootstrapService.name);

  constructor(private competitionsSeeder: CompetitionsSeeder) {}

  async onApplicationBootstrap() {
    this.logger.log('Running seeders...');
    await this.competitionsSeeder.seed();
  }
}
