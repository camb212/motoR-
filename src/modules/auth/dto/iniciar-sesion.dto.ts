import { IsEmail, IsString } from 'class-validator';

export class IniciarSesionDto {
  @IsEmail()
  email: string;

  @IsString()
  contrasena: string;
}