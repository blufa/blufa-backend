import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRegistrationDto } from './dto/create-registration.dto.js';
import { EventsService } from './events.service.js';
import { Registration, RegistrationDocument } from './schemas/registration.schema.js';

@Injectable()
export class RegistrationsService {
  constructor(
    @InjectModel(Registration.name)
    private readonly registrationModel: Model<RegistrationDocument>,
    private readonly eventsService: EventsService,
  ) {}

  async create(eventSlug: string, dto: CreateRegistrationDto) {
    const event = await this.eventsService.findBySlugOrThrow(eventSlug);
    const prefix = event.type === 'Formation' ? 'FOR' : 'EVT';
    const count = await this.registrationModel.countDocuments({ type: event.type });
    const ref = `BG-${prefix}-${1001 + count}`;
    const registration = await this.registrationModel.create({
      event: event._id,
      type: event.type,
      ref,
      nom: dto.nom,
      prenom: dto.prenom,
      tel: dto.tel,
      email: dto.email,
      org: dto.org,
      paiement: dto.paiement || 'Orange Money',
    });
    return {
      ref: registration.ref,
      prenom: registration.prenom,
      nom: registration.nom,
      tel: registration.tel,
      paiement: registration.paiement,
      titre: event.title,
    };
  }

  async findAllAdmin() {
    const registrations = await this.registrationModel
      .find()
      .sort({ createdAt: -1 })
      .populate('event', 'title')
      .exec();
    return registrations.map((r) => ({
      _id: String(r._id),
      ref: r.ref,
      nom: r.nom,
      prenom: r.prenom,
      tel: r.tel,
      email: r.email,
      org: r.org,
      paiement: r.paiement,
      titre: (r.event as unknown as { title?: string })?.title ?? '',
      createdAt: (r as unknown as { createdAt?: Date }).createdAt,
    }));
  }

  async findOneAdmin(id: string) {
    const registration = await this.registrationModel
      .findById(id)
      .populate('event', 'title dates duree formateur')
      .exec();
    if (!registration) {
      throw new NotFoundException('Inscription introuvable.');
    }
    const event = registration.event as unknown as {
      title?: string;
      dates?: string;
      duree?: string;
      formateur?: string;
    };
    return {
      _id: String(registration._id),
      ref: registration.ref,
      nom: registration.nom,
      prenom: registration.prenom,
      event: {
        title: event?.title ?? '',
        dates: event?.dates ?? '',
        duree: event?.duree ?? '',
        formateur: event?.formateur,
      },
    };
  }
}
