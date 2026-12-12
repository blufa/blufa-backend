import { Transform } from 'class-transformer';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateRegistrationDto {
  @IsString()
  nom!: string;

  @IsString()
  prenom!: string;

  @IsString()
  tel!: string;

  @IsOptional()
  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  org?: string;

  @IsOptional()
  @IsString()
  paiement?: string;
}
