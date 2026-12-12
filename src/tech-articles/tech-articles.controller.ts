import { Controller, Get, Param } from '@nestjs/common';
import { TechArticlesService } from './tech-articles.service.js';

@Controller('public/tech-articles')
export class TechArticlesController {
  constructor(private readonly techArticlesService: TechArticlesService) {}

  @Get()
  findAll() {
    return this.techArticlesService.findAll();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.techArticlesService.findOne(slug);
  }
}
