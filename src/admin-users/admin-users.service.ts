import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { AdminUser, AdminUserDocument } from './schemas/admin-user.schema.js';

@Injectable()
export class AdminUsersService {
  constructor(
    @InjectModel(AdminUser.name) private readonly adminUserModel: Model<AdminUserDocument>,
  ) {}

  findByEmail(email: string) {
    return this.adminUserModel.findOne({ email: email.toLowerCase().trim() }).exec();
  }

  async upsert(email: string, passwordHash: string, role = 'admin') {
    return this.adminUserModel
      .findOneAndUpdate(
        { email: email.toLowerCase().trim() },
        { email: email.toLowerCase().trim(), passwordHash, role },
        { upsert: true, new: true },
      )
      .exec();
  }

  findAll() {
    return this.adminUserModel.find().select('-passwordHash').sort({ createdAt: 1 }).exec();
  }

  async create(email: string, password: string, role = 'admin') {
    const existing = await this.findByEmail(email);
    if (existing) {
      throw new ConflictException('Un compte existe déjà avec cet e-mail.');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.adminUserModel.create({ email: email.toLowerCase().trim(), passwordHash, role });
    return { id: user.id as string, email: user.email, role: user.role };
  }

  async remove(id: string) {
    const total = await this.adminUserModel.countDocuments().exec();
    if (total <= 1) {
      throw new BadRequestException('Impossible de supprimer le dernier compte administrateur.');
    }
    const deleted = await this.adminUserModel.findByIdAndDelete(id).exec();
    if (!deleted) {
      throw new NotFoundException('Compte introuvable.');
    }
    return { success: true };
  }
}
