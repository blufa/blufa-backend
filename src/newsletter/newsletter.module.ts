import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import { NewsletterAdminController, PublicNewsletterController } from './newsletter.controller.js';
import { NewsletterService } from './newsletter.service.js';
import { NewsletterSubscriber, NewsletterSubscriberSchema } from './schemas/newsletter-subscriber.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: NewsletterSubscriber.name, schema: NewsletterSubscriberSchema }]),
    AuthModule,
  ],
  controllers: [PublicNewsletterController, NewsletterAdminController],
  providers: [NewsletterService],
})
export class NewsletterModule {}
