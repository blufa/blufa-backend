import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ContactMessageDocument = HydratedDocument<ContactMessage>;

@Schema({ timestamps: true, collection: 'contact_messages' })
export class ContactMessage {
  @Prop({ type: String, required: true })
  nom!: string;

  @Prop({ type: String })
  entreprise?: string;

  @Prop({ type: String, required: true })
  contact!: string;

  @Prop({ type: String })
  objet?: string;

  @Prop({ type: String, required: true })
  message!: string;
}

export const ContactMessageSchema = SchemaFactory.createForClass(ContactMessage);
