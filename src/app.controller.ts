import { Controller, Get, Redirect } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller()
export class AppController {
  // http://localhost:3000  ->  redirige vers Swagger
  @Get()
  @Redirect('/api', 302)
  racine() {}
}
