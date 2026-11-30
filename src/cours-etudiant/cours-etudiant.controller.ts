import { Controller, Post, Get, Patch, Delete, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CoursEtudiantService } from './cours-etudiant.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@ApiTags('Cours-Etudiant (inscriptions)')
@Controller('cours-etudiant')
export class CoursEtudiantController {
  constructor(private readonly service: CoursEtudiantService) {}

  @Post() @ApiOperation({ summary: 'Inscrire un etudiant a un cours (avec date)' })
  inscrire(@Body() dto: CreateCoursEtudiantDto) { return this.service.inscrire(dto); }

  @Get() @ApiOperation({ summary: 'Lister toutes les inscriptions' })
  findAll() { return this.service.findAll(); }

  @Get('etudiant/:id') @ApiOperation({ summary: "Cours d'un etudiant" })
  coursParEtudiant(@Param('id', ParseIntPipe) id: number) { return this.service.findCoursByEtudiant(id); }

  @Get('cours/:id') @ApiOperation({ summary: "Etudiants d'un cours" })
  etudiantsParCours(@Param('id', ParseIntPipe) id: number) { return this.service.findEtudiantsByCours(id); }

  @Patch(':id') @ApiOperation({ summary: "Modifier la date d'une inscription" })
  modifierDate(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCoursEtudiantDto) { return this.service.modifierDate(id, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Supprimer une inscription' })
  supprimer(@Param('id', ParseIntPipe) id: number) { return this.service.supprimer(id); }
}
