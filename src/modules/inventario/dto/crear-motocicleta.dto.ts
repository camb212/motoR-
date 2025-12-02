import { IsString, IsNumber, IsOptional, IsIn, Min } from 'class-validator';

export class CrearMotocicletaDto {
  @IsString()
  modelo: string;

  @IsString()
  marca: string;

  @IsNumber()
  anio: number;

  @IsNumber()
  precio: number;

  @IsOptional()
  @IsIn(['nueva', 'usada'])
  condicion?: 'nueva' | 'usada';

  @IsOptional()
  @IsNumber()
  @Min(0)
  stock?: number;

  @IsOptional()
  @IsString()
  color?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}