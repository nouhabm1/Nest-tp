import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cours } from './cours.entity';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';

@Injectable()
export class CoursService {
  constructor(@InjectRepository(Cours) private repo: Repository<Cours>) {}

  create(dto: CreateCoursDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: number) {
    const c = await this.repo.findOne({
      where: { id },
      relations: ['coursEtudiants', 'coursEtudiants.etudiant'],
    });
    if (!c) throw new NotFoundException('Cours introuvable');
    return c;
  }

  async update(id: number, dto: UpdateCoursDto) {
    const c = await this.repo.findOneBy({ id });
    if (!c) throw new NotFoundException('Cours introuvable');
    return this.repo.save(Object.assign(c, dto));
  }

  async remove(id: number) {
    const r = await this.repo.delete(id);
    if (!r.affected) throw new NotFoundException('Cours introuvable');
    return { message: 'Cours supprime' };
  }
}
