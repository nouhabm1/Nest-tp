import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CoursEtudiant } from '../cours-etudiant/cours-etudiant.entity';

@Entity('cours')
export class Cours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  titre: string;

  @OneToMany(() => CoursEtudiant, (ce) => ce.cours)
  coursEtudiants: CoursEtudiant[];
}
