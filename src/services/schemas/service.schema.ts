import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ServiceDocument = HydratedDocument<ServiceItem>;

@Schema({ timestamps: true, collection: 'services' })
export class ServiceItem {
  @Prop({ type: String, required: true })
  title!: string;

  @Prop({ type: String, required: true })
  short!: string;

  @Prop({ type: String, required: true })
  text!: string;

  @Prop({ type: Number, default: 0 })
  order!: number;
}

export const ServiceSchema = SchemaFactory.createForClass(ServiceItem);
