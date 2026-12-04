import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { CompetitionsService } from '../competitions/competitions.service';
import { CreateCompetitionDto } from '../competitions/dto/create-competition.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('admin/competitions')
@UseGuards(JwtAuthGuard)
export class AdminCompetitionsController {
  constructor(private competitions: CompetitionsService) {}

  @Post()
  create(@Body() dto: CreateCompetitionDto) {
    return this.competitions.create(dto);
  }

  @Get()
  findAll() {
    return this.competitions.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.competitions.findOne(id);
  }
}
