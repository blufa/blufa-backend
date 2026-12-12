import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateContactDto } from './dto/create-contact.dto.js';
import { ContactMessage, ContactMessageDocument } from './schemas/contact-message.schema.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectModel(ContactMessage.name)
    private readonly contactMessageModel: Model<ContactMessageDocument>,
  ) {}

  create(dto: CreateContactDto) {
    return this.contactMessageModel.create(dto);
  }

  findAll() {
    return this.contactMessageModel.find().sort({ createdAt: -1 }).exec();
  }
}
