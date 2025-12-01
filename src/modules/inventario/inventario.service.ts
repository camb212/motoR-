import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Motocicleta } from './entity/motocicleta.entity';
import { CrearMotocicletaDto } from './dto/crear-motocicleta.dto';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(Motocicleta)
    private repo: Repository<Motocicleta>,
  ) {}

  crear(dto: CrearMotocicletaDto) {
    const moto = this.repo.create(dto);
    return this.repo.save(moto);
  }

  buscarTodas(consulta?: any) {
    const where: any = {};

    if (consulta?.marca) where.marca = consulta.marca;
    if (consulta?.condicion) where.condicion = consulta.condicion;

    if (consulta?.precioMinimo || consulta?.precioMaximo) {
      where.precio = Between(
        Number(consulta.precioMinimo ?? 0),
        Number(consulta.precioMaximo ?? 9999999),
      );
    }

    return this.repo.find({ where });
  }

  async buscarUna(id: number) {
    const moto = await this.repo.findOneBy({ id });

    if (!moto) throw new NotFoundException('Motocicleta no encontrada');
    return moto;
  }

  async actualizar(id: number, dto: Partial<CrearMotocicletaDto>) {
    const moto = await this.repo.preload({ id, ...dto });

    if (!moto) throw new NotFoundException('Motocicleta no encontrada');
    return this.repo.save(moto);
  }

  async eliminar(id: number) {
    const resultado = await this.repo.delete(id);
    if (resultado.affected === 0)
      throw new NotFoundException('Motocicleta no encontrada');

    return { eliminada: true };
  }
}
