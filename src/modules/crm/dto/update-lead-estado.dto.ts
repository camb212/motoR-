import { IsIn } from 'class-validator';

export class UpdateEstadoLeadDto {
  @IsIn(['nuevo', 'contactado', 'cotizado', 'cerrado'])
  estado: 'nuevo' | 'contactado' | 'cotizado' | 'cerrado';
}
