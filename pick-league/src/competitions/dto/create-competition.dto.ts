import { IsString, IsOptional, MinLength } from 'class-validator';

export class CreateCompetitionDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsString()
  season: string;
}
