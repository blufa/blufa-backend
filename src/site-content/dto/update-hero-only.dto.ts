import { IsOptional, IsString } from 'class-validator';

export class UpdateHeroOnlyDto {
  @IsOptional()
  @IsString()
  heroTitle?: string;

  @IsOptional()
  @IsString()
  heroDescription?: string;

  @IsOptional()
  @IsString()
  heroImage?: string;
}
