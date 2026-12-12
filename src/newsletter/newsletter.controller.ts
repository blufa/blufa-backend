import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateNewsletterSubscriberDto } from './dto/create-newsletter-subscriber.dto.js';
import { NewsletterService } from './newsletter.service.js';

@Controller('public/newsletter')
export class PublicNewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Post()
  subscribe(@Body() dto: CreateNewsletterSubscriberDto) {
    return this.newsletterService.subscribe(dto);
  }
}

@Controller('newsletter')
@UseGuards(JwtAuthGuard)
export class NewsletterAdminController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Get()
  findAll() {
    return this.newsletterService.findAll();
  }
}
