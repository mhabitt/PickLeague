import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCompetitionDto } from './dto/create-competition.dto';

@Injectable()
export class CompetitionsService {
  constructor(private prisma: PrismaService) {}

  create(dto: CreateCompetitionDto) {
    return this.prisma.competition.create({ data: dto });
  }

  findAll() {
    return this.prisma.competition.findMany({ orderBy: { name: 'asc' } });
  }

  async findOne(id: string) {
    const competition = await this.prisma.competition.findUnique({ where: { id } });
    if (!competition) throw new NotFoundException(`Competition ${id} not found`);
    return competition;
  }
}
