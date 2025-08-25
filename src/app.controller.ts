import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('products') // Base route: /products
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() // Route: GET  /products
  getHello(): string {
    return this.appService.getHello();
  }
}
