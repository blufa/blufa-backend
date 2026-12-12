import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import slugify from 'slugify';
import { CreateEventDto } from './dto/create-event.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { EventItem, EventDocument } from './schemas/event.schema.js';
import { Registration, RegistrationDocument } from './schemas/registration.schema.js';

const MONTHS = [
  'JANV.',
  'FÉVR.',
  'MARS',
  'AVR.',
  'MAI',
  'JUIN',
  'JUIL.',
  'AOÛT',
  'SEPT.',
  'OCT.',
  'NOV.',
  'DÉC.',
];

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(EventItem.name) private readonly eventModel: Model<EventDocument>,
    @InjectModel(Registration.name)
    private readonly registrationModel: Model<RegistrationDocument>,
  ) {}

  private async withAvailability(events: EventDocument[]) {
    const counts = await this.registrationModel.aggregate<{ _id: string; count: number }>([
      { $group: { _id: '$event', count: { $sum: 1 } } },
    ]);
    const byEvent = new Map(counts.map((c) => [String(c._id), c.count]));
    return events.map((event) => {
      const inscrits = byEvent.get(String(event._id)) ?? 0;
      const placesRestantes = Math.max(0, (event.places ?? 0) - inscrits);
      return { ...event.toObject(), inscrits, placesRestantes };
    });
  }

  async findAllPublic() {
    const events = await this.eventModel.find().sort({ startDate: 1 }).exec();
    return this.withAvailability(events);
  }

  async findOnePublic(slug: string) {
    const event = await this.eventModel.findOne({ slug }).exec();
    if (!event) {
      throw new NotFoundException('Session introuvable.');
    }
    const [decorated] = await this.withAvailability([event]);
    return decorated;
  }

  async findBySlugOrThrow(slug: string) {
    const event = await this.eventModel.findOne({ slug }).exec();
    if (!event) {
      throw new NotFoundException('Session introuvable.');
    }
    return event;
  }

  private async uniqueSlug(title: string) {
    const base = slugify(title, { lower: true, strict: true, locale: 'fr' });
    let candidate = base;
    let suffix = 2;
    while (await this.eventModel.exists({ slug: candidate })) {
      candidate = `${base}-${suffix}`;
      suffix += 1;
    }
    return candidate;
  }

  async create(dto: CreateEventDto) {
    const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(dto.startDate);
    const startDate = new Date(isDateOnly ? `${dto.startDate}T12:00:00` : dto.startDate);
    const slug = await this.uniqueSlug(dto.title);
    const created = await this.eventModel.create({
      slug,
      type: dto.type,
      title: dto.title,
      startDate,
      day: String(startDate.getDate()),
      month: MONTHS[startDate.getMonth()],
      dates: startDate.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      lieu: dto.lieu || 'Siège Blufa Group, Somayah, Coyah',
      duree: dto.duree || 'À préciser',
      tarif: dto.tarif || 'À préciser',
      places: dto.places ?? 20,
      resume: dto.resume || '',
      formateur: dto.formateur,
    });
    const [decorated] = await this.withAvailability([created]);
    return decorated;
  }

  async update(id: string, dto: UpdateEventDto) {
    const event = await this.eventModel.findById(id).exec();
    if (!event) {
      throw new NotFoundException('Session introuvable.');
    }

    // class-transformer sets DTO fields not present in the request body to `undefined`
    // own properties, so they must be filtered out before applying — otherwise they'd
    // overwrite the existing value for that field with `undefined`.
    const patch = Object.fromEntries(
      Object.entries(dto).filter(([, value]) => value !== undefined),
    ) as Partial<UpdateEventDto>;

    if (patch.startDate) {
      const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(patch.startDate);
      const startDate = new Date(isDateOnly ? `${patch.startDate}T12:00:00` : patch.startDate);
      event.startDate = startDate;
      event.day = String(startDate.getDate());
      event.month = MONTHS[startDate.getMonth()];
      event.dates = startDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    if (patch.title !== undefined) event.title = patch.title;
    if (patch.type !== undefined) event.type = patch.type;
    if (patch.duree !== undefined) event.duree = patch.duree;
    if (patch.lieu !== undefined) event.lieu = patch.lieu;
    if (patch.tarif !== undefined) event.tarif = patch.tarif;
    if (patch.places !== undefined) event.places = patch.places;
    if (patch.resume !== undefined) event.resume = patch.resume;
    if (patch.formateur !== undefined) event.formateur = patch.formateur;

    await event.save();
    const [decorated] = await this.withAvailability([event]);
    return decorated;
  }
}
