import { IsString, IsEmail, MinLength, IsOptional, IsIn } from 'class-validator';

export class RegistrarUsuarioDto {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  contrasena: string;

  @IsOptional()
  @IsIn(['admin', 'vendedor', 'gerente'])
  rol?: 'admin' | 'vendedor' | 'gerente';
}