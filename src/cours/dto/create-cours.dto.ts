import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCoursDto {
  @ApiProperty({ example: 'Mathematiques' })
  @IsString() @IsNotEmpty()
  titre: string;
}
