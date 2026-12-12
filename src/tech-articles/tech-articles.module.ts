import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TechArticle, TechArticleSchema } from './schemas/tech-article.schema.js';
import { TechArticlesController } from './tech-articles.controller.js';
import { TechArticlesService } from './tech-articles.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: TechArticle.name, schema: TechArticleSchema }])],
  controllers: [TechArticlesController],
  providers: [TechArticlesService],
  exports: [TechArticlesService],
})
export class TechArticlesModule {}
