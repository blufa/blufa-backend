import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type EventType = 'Formation' | 'Événement';

export type EventDocument = HydratedDocument<EventItem>;

@Schema({ timestamps: true, collection: 'events' })
export class EventItem {
  @Prop({ type: String, required: true, unique: true })
  slug!: string;

  @Prop({ type: String, required: true, enum: ['Formation', 'Événement'] })
  type!: EventType;

  @Prop({ type: String, required: true })
  title!: string;

  @Prop({ type: Date, required: true })
  startDate!: Date;

  @Prop({ type: String, required: true })
  day!: string;

  @Prop({ type: String, required: true })
  month!: string;

  @Prop({ type: String, required: true })
  dates!: string;

  @Prop({ type: String, default: 'À préciser' })
  horaires!: string;

  @Prop({ type: String, default: 'Siège Blufa Group, Somayah, Coyah' })
  lieu!: string;

  @Prop({ type: String, default: 'À préciser' })
  duree!: string;

  @Prop({ type: String, default: 'À préciser' })
  tarif!: string;

  @Prop({ type: Number, default: 20 })
  places!: number;

  @Prop({ type: String, default: '' })
  resume!: string;

  @Prop({ type: [String], default: [] })
  objectifs!: string[];

  @Prop({ type: [String], default: [] })
  programme!: string[];

  @Prop({ type: String, default: 'À préciser.' })
  public!: string;

  @Prop({
    type: String,
    default:
      'https://images.unsplash.com/photo-1758270705067-0d7edee57af0?auto=format&fit=crop&w=1600&q=70',
  })
  img!: string;

  @Prop({ type: String })
  formateur?: string;

  @Prop({ type: String })
  credit?: string;

  @Prop({ type: String })
  href?: string;
}

export const EventSchema = SchemaFactory.createForClass(EventItem);
