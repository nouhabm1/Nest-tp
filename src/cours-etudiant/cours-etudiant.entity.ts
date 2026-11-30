import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Etudiant } from '../etudiants/etudiant.entity';
import { Cours } from '../cours/cours.entity';

@Entity('cours_etudiant')
@Unique(['etudiant', 'cours'])
export class CoursEtudiant {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: string;

  @ManyToOne(() => Etudiant, (e) => e.coursEtudiants, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'etudiant_id' })
  etudiant: Etudiant;

  @ManyToOne(() => Cours, (c) => c.coursEtudiants, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'cours_id' })
  cours: Cours;
}
