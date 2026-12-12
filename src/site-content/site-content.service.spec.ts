import { describe, expect, it, vi } from 'vitest';
import { SiteContentService } from './site-content.service.js';

function fakeDoc(initial: Record<string, unknown>) {
  return { ...initial, markModified: vi.fn(), save: vi.fn().mockResolvedValue(undefined) };
}

describe('SiteContentService', () => {
  it('creates the default document when none exists yet', async () => {
    const created = { home: { heroKicker: 'Blufa Group' } };
    const model = {
      findOne: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue(null) }),
      create: vi.fn().mockResolvedValue(created),
    };
    const service = new SiteContentService(model as never);

    const result = await service.getOrCreate();

    expect(model.create).toHaveBeenCalledTimes(1);
    expect(result).toBe(created);
  });

  it('merges a partial patch into a section without dropping its other fields', async () => {
    const doc = fakeDoc({ footer: { ctaTitle: 'Ancien titre', legalLine: 'Mention légale' } });
    const model = { findOne: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue(doc) }) };
    const service = new SiteContentService(model as never);

    const result = await service.updateSection('footer', { ctaTitle: 'Nouveau titre' });

    expect(result.footer).toEqual({ ctaTitle: 'Nouveau titre', legalLine: 'Mention légale' });
    expect(doc.markModified).toHaveBeenCalledWith('footer');
    expect(doc.save).toHaveBeenCalledTimes(1);
  });

  it('ignores explicit `undefined` properties on the patch instead of wiping the existing value', async () => {
    // Mirrors what class-transformer produces for a DTO field declared without an
    // initializer: the property exists on the instance, set to `undefined`.
    const doc = fakeDoc({ footer: { ctaTitle: 'Ancien titre', legalLine: 'Mention légale' } });
    const model = { findOne: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue(doc) }) };
    const service = new SiteContentService(model as never);

    const result = await service.updateSection('footer', { ctaTitle: 'Nouveau titre', legalLine: undefined });

    expect(result.footer).toEqual({ ctaTitle: 'Nouveau titre', legalLine: 'Mention légale' });
  });
});
