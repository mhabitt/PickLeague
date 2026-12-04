import { Module } from '@nestjs/common';
import { AdminCompetitionsController } from './admin.competitions.controller';
import { CompetitionsModule } from '../competitions/competitions.module';

@Module({
  imports: [CompetitionsModule],
  controllers: [AdminCompetitionsController],
})
export class AdminModule {}
