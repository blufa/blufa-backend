import { IsOptional, IsString } from 'class-validator';

export class CreateContactDto {
  @IsString()
  nom!: string;

  @IsOptional()
  @IsString()
  entreprise?: string;

  @IsString()
  contact!: string;

  @IsOptional()
  @IsString()
  objet?: string;

  @IsString()
  message!: string;
}
