import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { NewsItem, NewsDocument } from './schemas/news.schema.js';

@Injectable()
export class NewsService {
  constructor(
    @InjectModel(NewsItem.name) private readonly newsModel: Model<NewsDocument>,
  ) {}

  findAll() {
    return this.newsModel.find().sort({ order: 1 }).exec();
  }

  async findOne(slug: string) {
    const article = await this.newsModel.findOne({ slug }).exec();
    if (!article) {
      throw new NotFoundException('Article introuvable.');
    }
    return article;
  }
}
