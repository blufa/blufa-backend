import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminUsersModule } from './admin-users/admin-users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CareersModule } from './careers/careers.module.js';
import { ContactModule } from './contact/contact.module.js';
import { EventsModule } from './events/events.module.js';
import { NewsModule } from './news/news.module.js';
import { ProjectsModule } from './projects/projects.module.js';
import { ServicesModule } from './services/services.module.js';
import { SiteContentModule } from './site-content/site-content.module.js';
import { TechArticlesModule } from './tech-articles/tech-articles.module.js';
import { NewsletterModule } from './newsletter/newsletter.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI') ?? 'mongodb://localhost:27017/blufa',
      }),
    }),
    AdminUsersModule,
    AuthModule,
    ServicesModule,
    EventsModule,
    ProjectsModule,
    NewsModule,
    ContactModule,
    CareersModule,
    SiteContentModule,
    TechArticlesModule,
    NewsletterModule,
  ],
})
export class AppModule {}
