import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({ _id: false })
export class PoleItem {
  @Prop({ type: String, required: true })
  title!: string;

  @Prop({ type: String, required: true })
  description!: string;
}
export const PoleItemSchema = SchemaFactory.createForClass(PoleItem);

@Schema({ _id: false })
export class LegalRow {
  @Prop({ type: String, required: true })
  label!: string;

  @Prop({ type: String, required: true })
  value!: string;
}
export const LegalRowSchema = SchemaFactory.createForClass(LegalRow);

@Schema({ _id: false })
export class HomeContent {
  @Prop({ type: String, default: '' })
  heroKicker!: string;

  @Prop({ type: String, default: '' })
  heroTitleLine1!: string;

  @Prop({ type: String, default: '' })
  heroTitleLine2!: string;

  @Prop({ type: String, default: '' })
  heroDescription!: string;

  @Prop({ type: String, default: '' })
  heroImage!: string;

  @Prop({ type: String, default: '' })
  groupeTeaser!: string;

  @Prop({ type: String, default: '' })
  groupeImageMain!: string;

  @Prop({ type: String, default: '' })
  groupeImageSecondary!: string;

  @Prop({ type: String, default: '' })
  polesIntro!: string;

  @Prop({ type: [PoleItemSchema], default: [] })
  poles!: PoleItem[];
}
export const HomeContentSchema = SchemaFactory.createForClass(HomeContent);

@Schema({ _id: false })
export class DirectionInfo {
  @Prop({ type: String, default: '' })
  nom!: string;

  @Prop({ type: String, default: '' })
  titre!: string;

  @Prop({ type: String, default: '' })
  sousTitre!: string;

  @Prop({ type: String, default: null })
  photoUrl!: string | null;
}
export const DirectionInfoSchema = SchemaFactory.createForClass(DirectionInfo);

@Schema({ _id: false })
export class GroupeContent {
  @Prop({ type: String, default: '' })
  heroTitle!: string;

  @Prop({ type: String, default: '' })
  heroDescription!: string;

  @Prop({ type: String, default: '' })
  heroImage!: string;

  @Prop({ type: String, default: '' })
  introImage!: string;

  @Prop({ type: String, default: '' })
  mission!: string;

  @Prop({ type: String, default: '' })
  vision!: string;

  @Prop({ type: String, default: '' })
  devise!: string;

  @Prop({ type: DirectionInfoSchema, default: () => ({}) })
  direction!: DirectionInfo;

  @Prop({ type: [LegalRowSchema], default: [] })
  legal!: LegalRow[];
}
export const GroupeContentSchema = SchemaFactory.createForClass(GroupeContent);

@Schema({ _id: false })
export class HeroOnlyContent {
  @Prop({ type: String, default: '' })
  heroTitle!: string;

  @Prop({ type: String, default: '' })
  heroDescription!: string;

  @Prop({ type: String, default: '' })
  heroImage!: string;
}
export const HeroOnlyContentSchema = SchemaFactory.createForClass(HeroOnlyContent);

@Schema({ _id: false })
export class CarrieresContent extends HeroOnlyContent {
  @Prop({ type: String, default: '' })
  intro!: string;

  @Prop({ type: String, default: '' })
  email!: string;
}
export const CarrieresContentSchema = SchemaFactory.createForClass(CarrieresContent);

@Schema({ _id: false })
export class ContactContent extends HeroOnlyContent {
  @Prop({ type: String, default: '' })
  intro!: string;

  @Prop({ type: String, default: '' })
  phone!: string;

  @Prop({ type: String, default: '' })
  whatsapp!: string;

  @Prop({ type: String, default: '' })
  email!: string;

  @Prop({ type: String, default: '' })
  address!: string;

  @Prop({ type: String, default: '' })
  mapImage!: string;
}
export const ContactContentSchema = SchemaFactory.createForClass(ContactContent);

@Schema({ _id: false })
export class FooterContent {
  @Prop({ type: String, default: '' })
  ctaTitle!: string;

  @Prop({ type: String, default: '' })
  legalLine!: string;
}
export const FooterContentSchema = SchemaFactory.createForClass(FooterContent);

export type SiteContentDocument = HydratedDocument<SiteContent>;

@Schema({ timestamps: true, collection: 'site_content' })
export class SiteContent {
  @Prop({ type: HomeContentSchema, default: () => ({}) })
  home!: HomeContent;

  @Prop({ type: GroupeContentSchema, default: () => ({}) })
  groupe!: GroupeContent;

  @Prop({ type: HeroOnlyContentSchema, default: () => ({}) })
  expertises!: HeroOnlyContent;

  @Prop({ type: CarrieresContentSchema, default: () => ({}) })
  carrieres!: CarrieresContent;

  @Prop({ type: ContactContentSchema, default: () => ({}) })
  contact!: ContactContent;

  @Prop({ type: HeroOnlyContentSchema, default: () => ({}) })
  formations!: HeroOnlyContent;

  @Prop({ type: HeroOnlyContentSchema, default: () => ({}) })
  actualites!: HeroOnlyContent;

  @Prop({ type: HeroOnlyContentSchema, default: () => ({}) })
  projets!: HeroOnlyContent;

  @Prop({ type: FooterContentSchema, default: () => ({}) })
  footer!: FooterContent;
}

export const SiteContentSchema = SchemaFactory.createForClass(SiteContent);

export const SITE_CONTENT_SECTIONS = [
  'home',
  'groupe',
  'expertises',
  'carrieres',
  'contact',
  'formations',
  'actualites',
  'projets',
  'footer',
] as const;

export type SiteContentSection = (typeof SITE_CONTENT_SECTIONS)[number];
