import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import {
  JobApplication,
  JobApplicationDocument,
} from './schemas/job-application.schema.js';

@Injectable()
export class CareersService {
  constructor(
    @InjectModel(JobApplication.name)
    private readonly jobApplicationModel: Model<JobApplicationDocument>,
  ) {}

  create(dto: CreateApplicationDto, file: { originalname: string; filename: string }) {
    return this.jobApplicationModel.create({
      nom: dto.nom,
      telephone: dto.telephone,
      domaine: dto.domaine,
      cvFilename: file.originalname,
      cvPath: file.filename,
    });
  }

  findAll() {
    return this.jobApplicationModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOneOrThrow(id: string) {
    const application = await this.jobApplicationModel.findById(id).exec();
    if (!application) {
      throw new NotFoundException('Candidature introuvable.');
    }
    return application;
  }
}
