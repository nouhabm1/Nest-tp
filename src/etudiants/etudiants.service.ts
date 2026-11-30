import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Etudiant } from './etudiant.entity';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

@Injectable()
export class EtudiantsService {
  constructor(@InjectRepository(Etudiant) private repo: Repository<Etudiant>) {}

  create(dto: CreateEtudiantDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const e = await this.repo.findOne({
      where: { id },
      relations: ['coursEtudiants', 'coursEtudiants.cours'],
    });
    if (!e) throw new NotFoundException('Etudiant introuvable');
    return e;
  }

  async update(id: number, dto: UpdateEtudiantDto) {
    const e = await this.repo.findOneBy({ id });
    if (!e) throw new NotFoundException('Etudiant introuvable');
    return this.repo.save(Object.assign(e, dto));
  }

  async remove(id: number) {
    const r = await this.repo.delete(id);
    if (!r.affected) throw new NotFoundException('Etudiant introuvable');
    return { message: 'Etudiant supprime' };
  }
}
