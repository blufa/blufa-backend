import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class TechBlock {
  @Prop({ type: String, required: true, enum: ['p', 'h', 'code'] })
  t!: 'p' | 'h' | 'code';

  @Prop({ type: String, required: true })
  v!: string;

  @Prop({ type: String })
  lang?: string;

  @Prop({ type: String })
  file?: string;
}
export const TechBlockSchema = SchemaFactory.createForClass(TechBlock);

export type TechArticleDocument = HydratedDocument<TechArticle>;

@Schema({ timestamps: true, collection: 'tech_articles' })
export class TechArticle {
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
  niveau!: string;

  @Prop({ type: String, required: true })
  date!: string;

  @Prop({ type: String, required: true })
  lecture!: string;

  @Prop({ type: String, required: true })
  chapo!: string;

  @Prop({ type: [TechBlockSchema], default: [] })
  blocks!: TechBlock[];

  @Prop({ type: Number, default: 0 })
  order!: number;
}

export const TechArticleSchema = SchemaFactory.createForClass(TechArticle);
