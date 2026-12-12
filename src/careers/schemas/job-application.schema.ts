import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type JobApplicationDocument = HydratedDocument<JobApplication>;

@Schema({ timestamps: true, collection: 'job_applications' })
export class JobApplication {
  @Prop({ type: String, required: true })
  nom!: string;

  @Prop({ type: String, required: true })
  telephone!: string;

  @Prop({ type: String, required: true })
  domaine!: string;

  @Prop({ type: String, required: true })
  cvFilename!: string;

  @Prop({ type: String, required: true })
  cvPath!: string;
}

export const JobApplicationSchema = SchemaFactory.createForClass(JobApplication);
