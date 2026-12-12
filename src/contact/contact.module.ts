import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import { ContactAdminController, PublicContactController } from './contact.controller.js';
import { ContactService } from './contact.service.js';
import { ContactMessage, ContactMessageSchema } from './schemas/contact-message.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ContactMessage.name, schema: ContactMessageSchema }]),
    AuthModule,
  ],
  controllers: [PublicContactController, ContactAdminController],
  providers: [ContactService],
})
export class ContactModule {}
