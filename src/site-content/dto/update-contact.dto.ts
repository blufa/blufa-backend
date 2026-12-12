import { IsOptional, IsString } from 'class-validator';
import { UpdateHeroOnlyDto } from './update-hero-only.dto.js';

export class UpdateContactDto extends UpdateHeroOnlyDto {
  @IsOptional()
  @IsString()
  intro?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  whatsapp?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  mapImage?: string;
}
