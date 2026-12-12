import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module.js';
import { CareersAdminController, PublicCareersController } from './careers.controller.js';
import { CareersService } from './careers.service.js';
import { JobApplication, JobApplicationSchema } from './schemas/job-application.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: JobApplication.name, schema: JobApplicationSchema }]),
    AuthModule,
  ],
  controllers: [PublicCareersController, CareersAdminController],
  providers: [CareersService],
})
export class CareersModule {}
