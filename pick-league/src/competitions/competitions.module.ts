import { Module } from '@nestjs/common';
import { CompetitionsService } from './competitions.service';
import { CompetitionsSeeder } from './competitions.seeder';

@Module({
  providers: [CompetitionsService, CompetitionsSeeder],
  exports: [CompetitionsService, CompetitionsSeeder],
})
export class CompetitionsModule {}
