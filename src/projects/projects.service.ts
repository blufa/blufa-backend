import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Project, ProjectDocument } from './schemas/project.schema.js';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectModel(Project.name) private readonly projectModel: Model<ProjectDocument>,
  ) {}

  findAll() {
    return this.projectModel.find().sort({ order: 1 }).exec();
  }

  async findOne(slug: string) {
    const project = await this.projectModel.findOne({ slug }).exec();
    if (!project) {
      throw new NotFoundException('Projet introuvable.');
    }
    return project;
  }
}
