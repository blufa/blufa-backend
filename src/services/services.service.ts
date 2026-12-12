import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ServiceItem, ServiceDocument } from './schemas/service.schema.js';

@Injectable()
export class ServicesService {
  constructor(
    @InjectModel(ServiceItem.name) private readonly serviceModel: Model<ServiceDocument>,
  ) {}

  findAll() {
    return this.serviceModel.find().sort({ order: 1 }).exec();
  }
}
