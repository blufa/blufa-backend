import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SITE_CONTENT_DEFAULTS } from './site-content.defaults.js';
import { SiteContent, SiteContentDocument, SiteContentSection } from './schemas/site-content.schema.js';

@Injectable()
export class SiteContentService {
  constructor(
    @InjectModel(SiteContent.name) private readonly siteContentModel: Model<SiteContentDocument>,
  ) {}

  async getOrCreate(): Promise<SiteContentDocument> {
    const existing = await this.siteContentModel.findOne().exec();
    if (existing) return existing;
    return this.siteContentModel.create(SITE_CONTENT_DEFAULTS);
  }

  async updateSection(section: SiteContentSection, patch: object): Promise<SiteContentDocument> {
    const doc = await this.getOrCreate();
    const currentPlain = JSON.parse(JSON.stringify(doc[section] ?? {})) as Record<string, unknown>;
    // class-transformer instantiates DTO fields declared without an initializer as `undefined`
    // own properties (TS "useDefineForClassFields" with ES2022+ targets) — those must be dropped
    // before merging, otherwise they'd overwrite (and wipe) the existing value for that field.
    const definedPatch = Object.fromEntries(
      Object.entries(patch as Record<string, unknown>).filter(([, value]) => value !== undefined),
    );
    const merged = { ...currentPlain, ...definedPatch };
    (doc as unknown as Record<string, unknown>)[section] = merged;
    doc.markModified(section);
    await doc.save();
    return doc;
  }
}
