import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProjectDocument = HydratedDocument<Project>;

@Schema({ timestamps: true, collection: 'projects' })
export class Project {
  @Prop({ type: String, required: true, unique: true })
  slug!: string;

  @Prop({ type: String, required: true })
  img!: string;

  @Prop({ type: String })
  credit?: string;

  @Prop({ type: String })
  href?: string;

  @Prop({ type: String, required: true })
  title!: string;

  @Prop({ type: String, required: true })
  cat!: string;

  @Prop({ type: String, required: true })
  client!: string;

  @Prop({ type: String, required: true })
  lieu!: string;

  @Prop({ type: String, required: true })
  annee!: string;

  @Prop({ type: String, required: true })
  contexte!: string;

  @Prop({ type: String, required: true })
  solution!: string;

  @Prop({ type: String, required: true })
  resultat!: string;

  @Prop({ type: Number, default: 0 })
  order!: number;
}

export const ProjectSchema = SchemaFactory.createForClass(Project);
