import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEtudiantDto {
  @ApiProperty({ example: 'Ben Ali' })
  @IsString() @IsNotEmpty()
  nom: string;

  @ApiProperty({ example: 'Sami' })
  @IsString() @IsNotEmpty()
  prenom: string;
}
