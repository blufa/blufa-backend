import { IsString } from 'class-validator';

export class CreateApplicationDto {
  @IsString()
  nom!: string;

  @IsString()
  telephone!: string;

  @IsString()
  domaine!: string;
}
