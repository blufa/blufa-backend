import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateRegistrationDto } from './dto/create-registration.dto.js';
import { RegistrationsService } from './registrations.service.js';

@Controller('public/events/:slug/registrations')
export class PublicRegistrationsController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Post()
  create(@Param('slug') slug: string, @Body() dto: CreateRegistrationDto) {
    return this.registrationsService.create(slug, dto);
  }
}

@Controller('registrations')
@UseGuards(JwtAuthGuard)
export class RegistrationsAdminController {
  constructor(private readonly registrationsService: RegistrationsService) {}

  @Get()
  findAll() {
    return this.registrationsService.findAllAdmin();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.registrationsService.findOneAdmin(id);
  }
}
