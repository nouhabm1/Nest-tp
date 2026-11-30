import { Controller, Get, Post, Patch, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly service: CoursService) {}

  @Post() @ApiOperation({ summary: 'Creer un cours' })
  create(@Body() dto: CreateCoursDto) { return this.service.create(dto); }

  @Get() @ApiOperation({ summary: 'Lister les cours' })
  findAll() { return this.service.findAll(); }

  @Get(':id') @ApiOperation({ summary: 'Un cours avec ses etudiants et dates' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Patch(':id') @ApiOperation({ summary: 'Modifier un cours' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursDto) { return this.service.update(id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Supprimer un cours' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
