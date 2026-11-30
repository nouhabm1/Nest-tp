import { IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateCoursEtudiantDto {
  @ApiProperty({ example: '2026-12-15' })
  @IsDateString()
  date: string;
}
