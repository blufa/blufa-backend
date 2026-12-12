import { IsOptional, IsString } from 'class-validator';

export class UpdateFooterDto {
  @IsOptional()
  @IsString()
  ctaTitle?: string;

  @IsOptional()
  @IsString()
  legalLine?: string;
}
