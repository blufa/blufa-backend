import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateNewsletterSubscriberDto } from './dto/create-newsletter-subscriber.dto.js';
import { NewsletterSubscriber, NewsletterSubscriberDocument } from './schemas/newsletter-subscriber.schema.js';

@Injectable()
export class NewsletterService {
  constructor(
    @InjectModel(NewsletterSubscriber.name)
    private readonly newsletterSubscriberModel: Model<NewsletterSubscriberDocument>,
  ) {}

  subscribe(dto: CreateNewsletterSubscriberDto) {
    const email = dto.email.toLowerCase().trim();
    return this.newsletterSubscriberModel.findOneAndUpdate({ email }, { email }, { upsert: true, new: true }).exec();
  }

  findAll() {
    return this.newsletterSubscriberModel.find().sort({ createdAt: -1 }).exec();
  }
}
