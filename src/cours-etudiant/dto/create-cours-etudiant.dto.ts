import { IsInt, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCoursEtudiantDto {
  @ApiProperty({ example: 1 })
  @IsInt() etudiantId: number;

  @ApiProperty({ example: 1 })
  @IsInt() coursId: number;

  @ApiPropertyOptional({ example: '2026-11-30', description: "Par defaut : date du jour" })
  @IsOptional() @IsDateString() date?: string;
}
