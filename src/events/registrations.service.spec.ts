import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { RegistrationsService } from './registrations.service.js';

function modelWithFindById(result: unknown) {
  return {
    findById: vi.fn().mockReturnValue({
      populate: vi.fn().mockReturnValue({ exec: vi.fn().mockResolvedValue(result) }),
    }),
  };
}

describe('RegistrationsService.findOneAdmin', () => {
  it('throws NotFoundException when the registration does not exist', async () => {
    const service = new RegistrationsService(modelWithFindById(null) as never, {} as never);

    await expect(service.findOneAdmin('missing-id')).rejects.toBeInstanceOf(NotFoundException);
  });

  it('returns the registration with its populated event fields', async () => {
    const doc = {
      _id: 'reg-1',
      ref: 'BG-FOR-1001',
      nom: 'Diallo',
      prenom: 'Mariama',
      event: { title: 'Développement web', dates: '12 – 23 janvier 2027', duree: '40 heures', formateur: 'Alpha Condé' },
    };
    const service = new RegistrationsService(modelWithFindById(doc) as never, {} as never);

    const result = await service.findOneAdmin('reg-1');

    expect(result).toEqual({
      _id: 'reg-1',
      ref: 'BG-FOR-1001',
      nom: 'Diallo',
      prenom: 'Mariama',
      event: { title: 'Développement web', dates: '12 – 23 janvier 2027', duree: '40 heures', formateur: 'Alpha Condé' },
    });
  });
});
