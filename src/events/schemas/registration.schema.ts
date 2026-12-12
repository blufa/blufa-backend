import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type RegistrationDocument = HydratedDocument<Registration>;

@Schema({ timestamps: true, collection: 'registrations' })
export class Registration {
  @Prop({ type: Types.ObjectId, ref: 'EventItem', required: true })
  event!: Types.ObjectId;

  @Prop({ type: String, required: true, enum: ['Formation', 'Événement'] })
  type!: 'Formation' | 'Événement';

  @Prop({ type: String, required: true, unique: true })
  ref!: string;

  @Prop({ type: String, required: true })
  nom!: string;

  @Prop({ type: String, required: true })
  prenom!: string;

  @Prop({ type: String, required: true })
  tel!: string;

  @Prop({ type: String })
  email?: string;

  @Prop({ type: String })
  org?: string;

  @Prop({ type: String, default: 'Orange Money' })
  paiement!: string;
}

export const RegistrationSchema = SchemaFactory.createForClass(Registration);
