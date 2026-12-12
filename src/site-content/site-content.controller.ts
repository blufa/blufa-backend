import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { UpdateCarrieresDto } from './dto/update-carrieres.dto.js';
import { UpdateContactDto } from './dto/update-contact.dto.js';
import { UpdateFooterDto } from './dto/update-footer.dto.js';
import { UpdateGroupeDto } from './dto/update-groupe.dto.js';
import { UpdateHeroOnlyDto } from './dto/update-hero-only.dto.js';
import { UpdateHomeDto } from './dto/update-home.dto.js';
import { SiteContentService } from './site-content.service.js';
import { ensureImagesUploadsDir, IMAGES_UPLOADS_DIR } from './uploads.config.js';

ensureImagesUploadsDir();

const IMAGE_MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

@Controller('public/site-content')
export class PublicSiteContentController {
  constructor(private readonly siteContentService: SiteContentService) {}

  @Get()
  findOne() {
    return this.siteContentService.getOrCreate();
  }
}

@Controller('site-content')
@UseGuards(JwtAuthGuard)
export class SiteContentAdminController {
  constructor(private readonly siteContentService: SiteContentService) {}

  @Get()
  findOne() {
    return this.siteContentService.getOrCreate();
  }

  @Patch('home')
  updateHome(@Body() dto: UpdateHomeDto) {
    return this.siteContentService.updateSection('home', dto);
  }

  @Patch('groupe')
  updateGroupe(@Body() dto: UpdateGroupeDto) {
    return this.siteContentService.updateSection('groupe', dto);
  }

  @Patch('expertises')
  updateExpertises(@Body() dto: UpdateHeroOnlyDto) {
    return this.siteContentService.updateSection('expertises', dto);
  }

  @Patch('carrieres')
  updateCarrieres(@Body() dto: UpdateCarrieresDto) {
    return this.siteContentService.updateSection('carrieres', dto);
  }

  @Patch('contact')
  updateContact(@Body() dto: UpdateContactDto) {
    return this.siteContentService.updateSection('contact', dto);
  }

  @Patch('formations')
  updateFormations(@Body() dto: UpdateHeroOnlyDto) {
    return this.siteContentService.updateSection('formations', dto);
  }

  @Patch('actualites')
  updateActualites(@Body() dto: UpdateHeroOnlyDto) {
    return this.siteContentService.updateSection('actualites', dto);
  }

  @Patch('projets')
  updateProjets(@Body() dto: UpdateHeroOnlyDto) {
    return this.siteContentService.updateSection('projets', dto);
  }

  @Patch('footer')
  updateFooter(@Body() dto: UpdateFooterDto) {
    return this.siteContentService.updateSection('footer', dto);
  }

  @Post('images')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: IMAGES_UPLOADS_DIR,
        filename: (_req, file, callback) => {
          const extension = IMAGE_MIME_EXTENSIONS[file.mimetype] ?? '';
          callback(null, `${randomUUID()}${extension}`);
        },
      }),
      fileFilter: (_req, file, callback) => {
        if (!IMAGE_MIME_EXTENSIONS[file.mimetype]) {
          callback(new BadRequestException("L'image doit être au format JPEG, PNG ou WebP."), false);
          return;
        }
        callback(null, true);
      },
      limits: { fileSize: 5 * 1024 * 1024 },
    }),
  )
  uploadImage(@UploadedFile() file?: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Aucune image reçue.');
    }
    return { url: `/uploads/images/${file.filename}` };
  }
}
