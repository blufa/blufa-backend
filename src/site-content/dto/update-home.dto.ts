import { Type } from 'class-transformer';
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';

export class PoleItemDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;
}

export class UpdateHomeDto {
  @IsOptional()
  @IsString()
  heroKicker?: string;

  @IsOptional()
  @IsString()
  heroTitleLine1?: string;

  @IsOptional()
  @IsString()
  heroTitleLine2?: string;

  @IsOptional()
  @IsString()
  heroDescription?: string;

  @IsOptional()
  @IsString()
  heroImage?: string;

  @IsOptional()
  @IsString()
  groupeTeaser?: string;

  @IsOptional()
  @IsString()
  groupeImageMain?: string;

  @IsOptional()
  @IsString()
  groupeImageSecondary?: string;

  @IsOptional()
  @IsString()
  polesIntro?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PoleItemDto)
  poles?: PoleItemDto[];
}
