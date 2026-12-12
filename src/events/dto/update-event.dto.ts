import { Type } from 'class-transformer';
import { IsIn, IsISO8601, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdateEventDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsIn(['Formation', 'Événement'])
  type?: 'Formation' | 'Événement';

  @IsOptional()
  @IsISO8601()
  startDate?: string;

  @IsOptional()
  @IsString()
  duree?: string;

  @IsOptional()
  @IsString()
  lieu?: string;

  @IsOptional()
  @IsString()
  tarif?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  places?: number;

  @IsOptional()
  @IsString()
  resume?: string;

  @IsOptional()
  @IsString()
  formateur?: string;
}
