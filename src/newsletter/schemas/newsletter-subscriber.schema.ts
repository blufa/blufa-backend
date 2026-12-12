import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NewsletterSubscriberDocument = HydratedDocument<NewsletterSubscriber>;

@Schema({ timestamps: true, collection: 'newsletter_subscribers' })
export class NewsletterSubscriber {
  @Prop({ type: String, required: true, unique: true, lowercase: true, trim: true })
  email!: string;
}

export const NewsletterSubscriberSchema = SchemaFactory.createForClass(NewsletterSubscriber);
