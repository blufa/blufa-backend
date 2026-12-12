import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import {
  EventsAdminController,
  PublicEventsController,
} from './events.controller.js';
import { EventsService } from './events.service.js';
import {
  PublicRegistrationsController,
  RegistrationsAdminController,
} from './registrations.controller.js';
import { RegistrationsService } from './registrations.service.js';
import { EventItem, EventSchema } from './schemas/event.schema.js';
import { Registration, RegistrationSchema } from './schemas/registration.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: EventItem.name, schema: EventSchema },
      { name: Registration.name, schema: RegistrationSchema },
    ]),
    AuthModule,
  ],
  controllers: [
    PublicEventsController,
    EventsAdminController,
    PublicRegistrationsController,
    RegistrationsAdminController,
  ],
  providers: [EventsService, RegistrationsService],
  exports: [EventsService],
})
export class EventsModule {}
