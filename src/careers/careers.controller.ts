import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Res,
  StreamableFile,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { createReadStream } from 'fs';
import { join } from 'path';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import type { Response } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CareersService } from './careers.service.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { ensureUploadsDir, UPLOADS_DIR } from './uploads.config.js';

ensureUploadsDir();

@Controller('public/careers')
export class PublicCareersController {
  constructor(private readonly careersService: CareersService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('cv', {
      storage: diskStorage({
        destination: UPLOADS_DIR,
        filename: (_req, file, callback) => {
          const extension = file.originalname.toLowerCase().endsWith('.pdf') ? '.pdf' : '';
          callback(null, `${randomUUID()}${extension}`);
        },
      }),
      fileFilter: (_req, file, callback) => {
        if (file.mimetype !== 'application/pdf') {
          callback(new BadRequestException('Le CV doit être un fichier PDF.'), false);
          return;
        }
        callback(null, true);
      },
      limits: { fileSize: 10 * 1024 * 1024 },
    }),
  )
  create(
    @Body() dto: CreateApplicationDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (!file) {
      throw new BadRequestException('Le CV (PDF) est obligatoire.');
    }
    return this.careersService.create(dto, file);
  }
}

@Controller('careers')
@UseGuards(JwtAuthGuard)
export class CareersAdminController {
  constructor(private readonly careersService: CareersService) {}

  @Get()
  findAll() {
    return this.careersService.findAll();
  }

  @Get(':id/cv')
  async downloadCv(@Param('id') id: string, @Res({ passthrough: true }) res: Response) {
    const application = await this.careersService.findOneOrThrow(id);
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${encodeURIComponent(application.cvFilename)}"`,
    });
    const stream = createReadStream(join(UPLOADS_DIR, application.cvPath));
    return new StreamableFile(stream);
  }
}
