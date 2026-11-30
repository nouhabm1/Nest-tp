import { Controller, Get, Post, Patch, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EtudiantsService } from './etudiants.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@ApiTags('Etudiants')
@Controller('etudiants')
export class EtudiantsController {
  constructor(private readonly service: EtudiantsService) {}

  @Post() @ApiOperation({ summary: 'Creer un etudiant' })
  create(@Body() dto: CreateEtudiantDto) { return this.service.create(dto); }

  @Get() @ApiOperation({ summary: 'Lister les etudiants' })
  findAll() { return this.service.findAll(); }

  @Get(':id') @ApiOperation({ summary: 'Un etudiant avec ses cours et dates' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Patch(':id') @ApiOperation({ summary: 'Modifier un etudiant' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEtudiantDto) { return this.service.update(id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Supprimer un etudiant' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
