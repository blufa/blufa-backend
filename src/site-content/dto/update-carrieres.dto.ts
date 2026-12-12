import { IsOptional, IsString } from 'class-validator';
import { UpdateHeroOnlyDto } from './update-hero-only.dto.js';

export class UpdateCarrieresDto extends UpdateHeroOnlyDto {
  @IsOptional()
  @IsString()
  intro?: string;

  @IsOptional()
  @IsString()
  email?: string;
}
