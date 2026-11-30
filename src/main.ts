import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Swagger : http://localhost:3006/api
  const config = new DocumentBuilder()
    .setTitle('Gestion Etudiants / Cours')
    .setDescription('Etudiant 1-N CoursEtudiant (date) N-1 Cours')
    .setVersion('1.0')
    .build();
  SwaggerModule.setup('api', app, SwaggerModule.createDocument(app, config));

  const port = 3006;
  await app.listen(port);
  console.log(`API     : http://localhost:${port}`);
  console.log(`Swagger : http://localhost:${port}/api`);
}
bootstrap();
