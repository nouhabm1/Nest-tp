import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursEtudiant } from './cours-etudiant.entity';
import { EtudiantsModule } from '../etudiants/etudiants.module';
import { CoursModule } from '../cours/cours.module';
import { CoursEtudiantService } from './cours-etudiant.service';
import { CoursEtudiantController } from './cours-etudiant.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CoursEtudiant]), EtudiantsModule, CoursModule],
  providers: [CoursEtudiantService],
  controllers: [CoursEtudiantController],
})
export class CoursEtudiantModule {}
