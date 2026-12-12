import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import { SiteContent, SiteContentSchema } from './schemas/site-content.schema.js';
import { PublicSiteContentController, SiteContentAdminController } from './site-content.controller.js';
import { SiteContentService } from './site-content.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: SiteContent.name, schema: SiteContentSchema }]), AuthModule],
  controllers: [PublicSiteContentController, SiteContentAdminController],
  providers: [SiteContentService],
  exports: [SiteContentService],
})
export class SiteContentModule {}
