import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventarioService } from './inventario.service';
import { InventarioController } from './inventario.controller';
import { Motocicleta, } from './entity/motocicleta.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Motocicleta])
  ],
  providers: [InventarioService],
  controllers: [InventarioController],
  exports: [InventarioService],
})
export class InventarioModule { }