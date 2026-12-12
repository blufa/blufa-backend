import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NewsDocument = HydratedDocument<NewsItem>;

@Schema({ timestamps: true, collection: 'news' })
export class NewsItem {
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
  date!: string;

  @Prop({ type: [String], default: [] })
  body!: string[];

  @Prop({ type: Number, default: 0 })
  order!: number;
}

export const NewsSchema = SchemaFactory.createForClass(NewsItem);
