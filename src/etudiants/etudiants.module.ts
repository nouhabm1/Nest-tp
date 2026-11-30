import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Etudiant } from './etudiant.entity';
import { EtudiantsService } from './etudiants.service';
import { EtudiantsController } from './etudiants.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Etudiant])],
  providers: [EtudiantsService],
  controllers: [EtudiantsController],
  exports: [TypeOrmModule],
})
export class EtudiantsModule {}
