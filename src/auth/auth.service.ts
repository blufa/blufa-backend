import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AdminUsersService } from '../admin-users/admin-users.service.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly adminUsersService: AdminUsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const user = await this.adminUsersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Identifiants invalides.');
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Identifiants invalides.');
    }
    const payload = { sub: user.id as string, email: user.email, role: user.role };
    return {
      accessToken: await this.jwtService.signAsync(payload),
      email: user.email,
      role: user.role,
    };
  }
}
