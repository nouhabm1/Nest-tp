import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { EtudiantsModule } from './etudiants/etudiants.module';
import { CoursModule } from './cours/cours.module';
import { CoursEtudiantModule } from './cours-etudiant/cours-etudiant.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',          // SQLite 100% JavaScript : aucune compilation native
      location: 'database.sqlite',
      autoSave: true,         // sauvegarde automatique dans le fichier
      autoLoadEntities: true,
      synchronize: true,      // cree les tables automatiquement (dev)
    }),
    EtudiantsModule,
    CoursModule,
    CoursEtudiantModule,
  ],
  controllers: [AppController],
})
export class AppModule {}TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3307,
  username: 'root',
  password: 'root',
  database: 'tp_nest',
  autoLoadEntities: true,
  synchronize: true,
})
