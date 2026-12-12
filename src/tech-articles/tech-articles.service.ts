import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TechArticle, TechArticleDocument } from './schemas/tech-article.schema.js';

@Injectable()
export class TechArticlesService {
  constructor(
    @InjectModel(TechArticle.name) private readonly techArticleModel: Model<TechArticleDocument>,
  ) {}

  findAll() {
    return this.techArticleModel.find().sort({ order: 1 }).exec();
  }

  async findOne(slug: string) {
    const article = await this.techArticleModel.findOne({ slug }).exec();
    if (!article) {
      throw new NotFoundException('Article introuvable.');
    }
    return article;
  }
}
