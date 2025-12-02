import { IsString, IsEmail, IsOptional } from 'class-validator';

export class CrearLeadDto {
  @IsString()
  nombre: string;

  @IsString()
  telefono: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  modeloInteres?: string;

  @IsOptional()
  @IsString()
  notas?: string;
}