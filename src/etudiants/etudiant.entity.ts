import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CoursEtudiant } from '../cours-etudiant/cours-etudiant.entity';

@Entity('etudiants')
export class Etudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @OneToMany(() => CoursEtudiant, (ce) => ce.etudiant)
  coursEtudiants: CoursEtudiant[];
}
