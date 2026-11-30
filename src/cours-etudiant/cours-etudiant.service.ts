import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursEtudiant } from './cours-etudiant.entity';
import { Etudiant } from '../etudiants/etudiant.entity';
import { Cours } from '../cours/cours.entity';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';

@Injectable()
export class CoursEtudiantService {
  constructor(
    @InjectRepository(CoursEtudiant) private ceRepo: Repository<CoursEtudiant>,
    @InjectRepository(Etudiant) private etudiantRepo: Repository<Etudiant>,
    @InjectRepository(Cours) private coursRepo: Repository<Cours>,
  ) {}

  async inscrire(dto: CreateCoursEtudiantDto) {
    const etudiant = await this.etudiantRepo.findOneBy({ id: dto.etudiantId });
    if (!etudiant) throw new NotFoundException('Etudiant introuvable');

    const cours = await this.coursRepo.findOneBy({ id: dto.coursId });
    if (!cours) throw new NotFoundException('Cours introuvable');

    const existe = await this.ceRepo.findOne({
      where: { etudiant: { id: dto.etudiantId }, cours: { id: dto.coursId } },
    });
    if (existe) throw new ConflictException('Etudiant deja inscrit a ce cours');

    const ce = this.ceRepo.create({
      etudiant,
      cours,
      date: dto.date ? dto.date.slice(0, 10) : new Date().toISOString().slice(0, 10),
    });
    return this.ceRepo.save(ce);
  }

  findAll() {
    return this.ceRepo.find({ relations: ['etudiant', 'cours'] });
  }

  findCoursByEtudiant(etudiantId: number) {
    return this.ceRepo.find({ where: { etudiant: { id: etudiantId } }, relations: ['cours'] });
  }

  findEtudiantsByCours(coursId: number) {
    return this.ceRepo.find({ where: { cours: { id: coursId } }, relations: ['etudiant'] });
  }

  async modifierDate(id: number, dto: UpdateCoursEtudiantDto) {
    const ce = await this.ceRepo.findOne({ where: { id }, relations: ['etudiant', 'cours'] });
    if (!ce) throw new NotFoundException('Inscription introuvable');
    ce.date = dto.date.slice(0, 10);
    return this.ceRepo.save(ce);
  }

  async supprimer(id: number) {
    const r = await this.ceRepo.delete(id);
    if (!r.affected) throw new NotFoundException('Inscription introuvable');
    return { message: 'Inscription supprimee' };
  }
}
